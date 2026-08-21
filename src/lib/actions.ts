'use server'

import { site, type Locale } from '@/content/site'
import { quoteForm, MAX_FILES, MAX_TOTAL_BYTES, type FieldGroup } from '@/lib/requests'
import type { FormState } from '@/lib/formState'


const messages = {
  required: {
    tr: 'Bu alan zorunludur.',
    en: 'This field is required.',
  },
  email: {
    tr: 'Geçerli bir e-posta adresi giriniz.',
    en: 'Please enter a valid email address.',
  },
  imo: {
    tr: 'IMO numarası 7 haneli olmalıdır.',
    en: 'The IMO number must be 7 digits.',
  },
  consent: {
    tr: 'Devam etmek için onay vermeniz gerekir.',
    en: 'Please give consent to continue.',
  },
  files: {
    tr: `En fazla ${MAX_FILES} dosya ve toplam 8 MB yükleyebilirsiniz.`,
    en: `You may upload up to ${MAX_FILES} files, 8 MB in total.`,
  },
  generic: {
    tr: 'Talep gönderilemedi. Lütfen tekrar deneyin veya doğrudan e-posta ile ulaşın.',
    en: 'The request could not be sent. Please try again or contact us directly by email.',
  },
  sent: {
    tr: 'Talebiniz alındı.',
    en: 'Your request has been received.',
  },
} as const

/** Basit, bagimliliksiz dogrulama. */
function validate(
  groups: FieldGroup[],
  formData: FormData,
  locale: Locale,
): { errors: Record<string, string>; values: Record<string, string> } {
  const errors: Record<string, string> = {}
  const values: Record<string, string> = {}

  for (const group of groups) {
    for (const field of group.fields) {
      const raw = formData.get(field.name)
      const value = typeof raw === 'string' ? raw.trim() : ''
      values[field.name] = value

      if (field.required && !value) {
        errors[field.name] = messages.required[locale]
        continue
      }
      if (!value) continue

      if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        errors[field.name] = messages.email[locale]
      }
      if (field.name === 'imo' && !/^\d{7}$/.test(value.replace(/\D/g, '').slice(0, 7)) ) {
        errors[field.name] = messages.imo[locale]
      }
    }
  }

  if (!formData.get('consent')) {
    errors.consent = messages.consent[locale]
  }

  return { errors, values }
}

function collectFiles(formData: FormData): { files: File[]; error: boolean } {
  const entries = formData.getAll('attachments').filter((f): f is File => f instanceof File && f.size > 0)
  const total = entries.reduce((sum, f) => sum + f.size, 0)
  if (entries.length > MAX_FILES || total > MAX_TOTAL_BYTES) return { files: [], error: true }
  return { files: entries, error: false }
}

function renderEmail(
  title: string,
  groups: FieldGroup[],
  values: Record<string, string>,
  locale: Locale,
  meta: Record<string, string>,
): { text: string; html: string } {
  const lines: string[] = [title, '='.repeat(title.length), '']
  const htmlParts: string[] = [
    `<h2 style="font-family:system-ui,sans-serif;color:#07131F;margin:0 0 16px">${escapeHtml(title)}</h2>`,
  ]

  for (const group of groups) {
    lines.push(group.title[locale].toUpperCase(), '-'.repeat(40))
    htmlParts.push(
      `<h3 style="font-family:system-ui,sans-serif;color:#18527A;font-size:13px;letter-spacing:.12em;text-transform:uppercase;margin:24px 0 8px">${escapeHtml(group.title[locale])}</h3>`,
      '<table style="width:100%;border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px">',
    )
    for (const field of group.fields) {
      const value = values[field.name]
      if (!value) continue
      const label = field.label[locale]
      const display =
        field.type === 'select'
          ? (field.options?.find((o) => o.value === value)?.label[locale] ?? value)
          : value
      lines.push(`${label}: ${display}`)
      htmlParts.push(
        `<tr><td style="padding:6px 12px 6px 0;color:#5b6b78;white-space:nowrap;vertical-align:top">${escapeHtml(label)}</td>` +
          `<td style="padding:6px 0;color:#07131F"><strong>${escapeHtml(display)}</strong></td></tr>`,
      )
    }
    lines.push('')
    htmlParts.push('</table>')
  }

  const metaLines = Object.entries(meta).map(([k, v]) => `${k}: ${v}`)
  lines.push('---', ...metaLines)
  htmlParts.push(
    `<p style="margin-top:24px;padding-top:12px;border-top:1px solid #d6e5ef;color:#5b6b78;font-family:system-ui,sans-serif;font-size:12px">${metaLines
      .map(escapeHtml)
      .join('<br>')}</p>`,
  )

  return { text: lines.join('\n'), html: htmlParts.join('') }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  )
}

/**
 * Talebi iletir.
 * RESEND_API_KEY tanimliysa e-posta gonderilir; tanimli degilse sunucu logina yazilir.
 * TODO: Kurumsal SMTP tercih ediliyorsa bu fonksiyon ilgili saglayiciyla degistirilebilir.
 */
async function deliver(
  subject: string,
  body: { text: string; html: string },
  files: File[],
  replyTo?: string,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  /**
   * Birden fazla alici desteklenir: REQUEST_INBOX_EMAIL degerine virgulle
   * ayrilmis adres yazilabilir. Gecis doneminde hem kurumsal kutuya hem
   * yedek bir adrese gondermek icin kullanislidir.
   */
  const to = (process.env.REQUEST_INBOX_EMAIL ?? site.requestInbox)
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean)
  const from = process.env.RESEND_FROM_EMAIL ?? `website@${new URL(site.url).hostname}`

  if (!apiKey) {
    console.error('[request] RESEND_API_KEY tanimli degil — e-posta GONDERILMEDI.')
    console.error(`[request] to=${to.join(', ')} subject=${subject}\n${body.text}`)
    if (files.length) console.error(`[request] ${files.length} ek dosya alindi (gonderilmedi).`)
    /**
     * Gelistirme ortaminda formu anahtarsiz test edebilmek icin basarili donuyoruz.
     * Uretimde sessizce "basarili" donmek talebi kaybetmek demektir: kullanici
     * mesajinin ulastigini sanir, kimseye hicbir sey ulasmaz. Bu yuzden hata donuyoruz.
     */
    return process.env.NODE_ENV !== 'production'
  }

  if (!process.env.RESEND_FROM_EMAIL) {
    console.warn(
      `[request] RESEND_FROM_EMAIL tanimli degil, "${from}" kullanilacak. ` +
        'Bu alan adi Resend tarafinda dogrulanmis degilse gonderim reddedilir.',
    )
  }

  const attachments = await Promise.all(
    files.map(async (file) => ({
      filename: file.name,
      content: Buffer.from(await file.arrayBuffer()).toString('base64'),
    })),
  )

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      text: body.text,
      html: body.html,
      ...(replyTo ? { reply_to: replyTo } : {}),
      ...(attachments.length ? { attachments } : {}),
    }),
  })

  if (!response.ok) {
    console.error('[request] Resend reddetti:', response.status, await response.text())
    return false
  }

  const result = (await response.json().catch(() => null)) as { id?: string } | null
  console.info(`[request] gonderildi → ${to.join(', ')} · resend id: ${result?.id ?? '—'}`)
  return true
}

async function handle(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const locale = (formData.get('locale') === 'en' ? 'en' : 'tr') as Locale
  const groups = quoteForm

  // Bot tuzagi: gorunmez alan doluysa sessizce basarili don.
  if (formData.get('company_website')) return { status: 'success' }

  const { errors, values } = validate(groups, formData, locale)
  const { files, error: fileError } = collectFiles(formData)
  if (fileError) errors.attachments = messages.files[locale]

  if (Object.keys(errors).length > 0) {
    return { status: 'error', errors, message: undefined }
  }

  const subject = `[TEKLİF] ${values.serviceType} · ${values.vesselType} ${values.length} · ${values.location}`
  const title = locale === 'tr' ? 'Yeni Teklif Talebi' : 'New Quote Request'

  const body = renderEmail(title, groups, values, locale, {
    Kaynak: `${site.url} (${locale.toUpperCase()})`,
    Ek: String(files.length),
  })

  try {
    const ok = await deliver(subject, body, files, values.email)
    if (!ok) return { status: 'error', message: messages.generic[locale] }
    return { status: 'success', message: messages.sent[locale] }
  } catch (error) {
    console.error('[request] gonderim hatasi:', error)
    return { status: 'error', message: messages.generic[locale] }
  }
}

export async function submitQuoteRequest(prev: FormState, formData: FormData): Promise<FormState> {
  return handle(prev, formData)
}
