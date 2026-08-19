'use client'

import { useActionState, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import type { FieldGroup, Field } from '@/lib/requests'
import { MAX_FILES } from '@/lib/requests'
import { initialFormState, type FormState } from '@/lib/formState'
import { ui } from '@/content/ui'
import { site, type Locale } from '@/content/site'
import { Arrow } from '../ui'

type Action = (state: FormState, formData: FormData) => Promise<FormState>

export function RequestForm({
  locale,
  groups,
  action,
  accent = 'navy',
}: {
  locale: Locale
  groups: FieldGroup[]
  action: Action
  accent?: 'navy' | 'signal'
}) {
  const [state, formAction] = useActionState(action, initialFormState)
  const formRef = useRef<HTMLFormElement>(null)
  const [fileNames, setFileNames] = useState<string[]>([])

  if (state.status === 'success') {
    return (
      <div className="border border-navy-950/10 bg-white p-10 lg:p-14">
        <span className="eyebrow text-navy-700">{ui.form.successTitle[locale]}</span>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-navy-950">
          {ui.form.successTitle[locale]}
        </h2>
        <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-navy-950/70">
          {ui.form.successBody[locale]}
        </p>
        <a
          href={`tel:${site.contact.phone247.replace(/\s/g, '')}`}
          className="mt-6 inline-block font-mono text-lg text-navy-700"
        >
          {site.contact.phone247}
        </a>
        <div className="mt-8">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="group inline-flex items-center gap-2.5 border border-navy-950/20 px-6 py-3.5 text-sm font-medium transition-colors hover:border-navy-950/50"
          >
            {ui.form.newRequest[locale]}
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <form ref={formRef} action={formAction} className="space-y-12" noValidate>
      <input type="hidden" name="locale" value={locale} />
      {/* Bot tuzagi - ekranda ve ekran okuyucuda gorunmez */}
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden opacity-0">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {groups.map((group, gi) => (
        <fieldset key={gi} className="border-t border-navy-950/15 pt-8">
          <legend className="sr-only">{group.title[locale]}</legend>
          <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
            <div>
              <p className="eyebrow text-navy-700">{String(gi + 1).padStart(2, '0')}</p>
              <h2 className="mt-3 text-lg font-semibold text-navy-950">{group.title[locale]}</h2>
              {group.description && (
                <p className="mt-2 text-sm leading-relaxed text-navy-950/55">{group.description[locale]}</p>
              )}
            </div>

            <div className="grid grid-cols-12 gap-x-5 gap-y-6">
              {group.fields.map((field) => (
                <FormField key={field.name} field={field} locale={locale} error={state.errors?.[field.name]} />
              ))}
            </div>
          </div>
        </fieldset>
      ))}

      {/* Dosya ekleri */}
      <fieldset className="border-t border-navy-950/15 pt-8">
        <legend className="sr-only">{locale === 'tr' ? 'Ekler' : 'Attachments'}</legend>
        <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
          <div>
            <p className="eyebrow text-navy-700">{String(groups.length + 1).padStart(2, '0')}</p>
            <h2 className="mt-3 text-lg font-semibold text-navy-950">
              {locale === 'tr' ? 'Ekler' : 'Attachments'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-950/55">{ui.form.fileHint[locale]}</p>
          </div>

          <div>
            <label className="flex cursor-pointer flex-col items-start border border-dashed border-navy-950/25 bg-white/50 px-6 py-8 transition-colors hover:border-navy-700 hover:bg-white">
              <span className="text-sm font-medium text-navy-950">
                {locale === 'tr' ? 'Dosya seçin veya sürükleyin' : 'Choose files or drag them here'}
              </span>
              <span className="mt-1 text-xs text-navy-950/50">
                {locale === 'tr'
                  ? `Yük listesi, teknik çizim, ölçü tablosu — en fazla ${MAX_FILES} dosya`
                  : `Cargo list, drawings, dimension sheet — up to ${MAX_FILES} files`}
              </span>
              <input
                type="file"
                name="attachments"
                multiple
                className="sr-only"
                onChange={(e) => setFileNames(Array.from(e.target.files ?? []).map((f) => f.name))}
              />
            </label>
            {fileNames.length > 0 && (
              <ul className="mt-3 space-y-1 font-mono text-xs text-navy-950/60">
                {fileNames.map((name) => (
                  <li key={name}>— {name}</li>
                ))}
              </ul>
            )}
            {state.errors?.attachments && <FieldError message={state.errors.attachments} />}
          </div>
        </div>
      </fieldset>

      {/* Onay + gonder */}
      <div className="border-t border-navy-950/15 pt-8">
        <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
          <div />
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-navy-950/75">
              <input
                type="checkbox"
                name="consent"
                className="mt-1 h-4 w-4 shrink-0 accent-[#18527A]"
              />
              <span>{ui.form.consent[locale]}</span>
            </label>
            {state.errors?.consent && <FieldError message={state.errors.consent} />}

            <p className="mt-4 text-xs leading-relaxed text-navy-950/45">{ui.form.privacy[locale]}</p>

            {state.status === 'error' && state.message && (
              <div className="mt-6 border-l-2 border-signal bg-signal/10 px-5 py-4">
                <p className="text-sm font-medium text-navy-950">{ui.form.errorTitle[locale]}</p>
                <p className="mt-1 text-sm text-navy-950/70">{state.message}</p>
              </div>
            )}

            <div className="mt-8">
              <SubmitButton locale={locale} accent={accent} />
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}

function SubmitButton({ locale, accent }: { locale: Locale; accent: 'navy' | 'signal' }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className={`group inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold transition-colors disabled:opacity-60 ${
        accent === 'signal'
          ? 'bg-signal text-navy-950 hover:bg-signal-dark hover:text-white'
          : 'bg-navy-700 text-white hover:bg-navy-600'
      }`}
    >
      {pending ? ui.form.submitting[locale] : ui.form.submit[locale]}
      {!pending && <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />}
    </button>
  )
}

function FormField({ field, locale, error }: { field: Field; locale: Locale; error?: string }) {
  const span = field.span ?? 12
  const spanClass = span === 4 ? 'col-span-12 sm:col-span-4' : span === 6 ? 'col-span-12 sm:col-span-6' : 'col-span-12'
  const id = `field-${field.name}`
  const describedBy = [field.hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ')

  const inputClass = `mt-2 w-full border bg-white px-4 py-3 text-[0.9375rem] text-navy-950 transition-colors placeholder:text-navy-950/35 focus:border-navy-700 focus:outline-none ${
    error ? 'border-signal-dark' : 'border-navy-950/20'
  }`

  return (
    <div className={spanClass}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-navy-950">{field.label[locale]}</span>
        {!field.required && (
          <span className="text-[0.6875rem] tracking-wide text-navy-950/40 uppercase">
            {ui.form.optional[locale]}
          </span>
        )}
      </label>

      {field.type === 'textarea' ? (
        <textarea
          id={id}
          name={field.name}
          rows={4}
          required={field.required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          placeholder={field.placeholder?.[locale]}
          className={`${inputClass} resize-y`}
        />
      ) : field.type === 'select' ? (
        <select
          id={id}
          name={field.name}
          required={field.required}
          defaultValue=""
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={inputClass}
        >
          <option value="" disabled>
            {ui.form.selectPlaceholder[locale]}
          </option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label[locale]}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type}
          required={field.required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          placeholder={field.placeholder?.[locale]}
          autoComplete={autoCompleteFor(field.name)}
          className={inputClass}
        />
      )}

      {field.hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-navy-950/50">
          {field.hint[locale]}
        </p>
      )}
      {error && <FieldError id={`${id}-error`} message={error} />}
    </div>
  )
}

function FieldError({ message, id }: { message: string; id?: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-signal-dark">
      {message}
    </p>
  )
}

function autoCompleteFor(name: string): string | undefined {
  switch (name) {
    case 'contactName':
      return 'name'
    case 'company':
      return 'organization'
    case 'email':
      return 'email'
    case 'phone':
      return 'tel'
    case 'country':
      return 'country-name'
    default:
      return undefined
  }
}
