import { Container, Section, Photo } from './ui'
import { PageHero } from './PageHero'
import { RequestForm } from './forms/RequestForm'
import { submitCharterRequest, submitAssistanceRequest } from '@/lib/actions'
import { charterForm, assistanceForm } from '@/lib/requests'
import { site, type Locale } from '@/content/site'
import { ui } from '@/content/ui'

export function CharterRequestPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageHero
        locale={locale}
        pageKey="requestCharter"
        eyebrow={locale === 'tr' ? 'Talep formu' : 'Request form'}
        title={
          locale === 'tr'
            ? 'Yükünüzü anlatın, tonaj alternatiflerini birlikte değerlendirelim'
            : 'Tell us about your cargo and we will work through the tonnage options'
        }
        lead={
          locale === 'tr'
            ? 'Aşağıdaki bilgiler, gerçekçi bir değerlendirme yapabilmemiz için gereken asgari çerçevedir. Eksik alan varsa yine gönderin — tamamlayıcı soruları biz sorarız.'
            : 'The fields below are the minimum frame we need for a realistic assessment. If something is missing, send it anyway — we will come back with the follow-up questions.'
        }
        meta={[
          {
            term: { tr: 'İlk dönüş', en: 'First response' }[locale] as string,
            value: locale === 'tr' ? 'Aynı iş günü' : 'Same working day',
          },
          {
            term: locale === 'tr' ? 'Tonaj alternatifi' : 'Tonnage options',
            value: locale === 'tr' ? '24–48 saat' : '24–48 hours',
          },
          {
            term: locale === 'tr' ? 'Doğrudan e-posta' : 'Direct email',
            value: site.contact.email,
          },
        ]}
        image="bulk-carrier-silos"
      />

      <Section tone="light">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_20rem] lg:gap-20">
            <RequestForm locale={locale} groups={charterForm} action={submitCharterRequest} />
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <SideNote
                locale={locale}
                title={locale === 'tr' ? 'Neden bu kadar alan var?' : 'Why so many fields?'}
                body={
                  locale === 'tr'
                    ? 'Ad-soyad-telefon isteyen genel bir form, size “size döneceğiz” demekten başka bir şey üretmez. Yük, liman ve laycan bilindiğinde ilk cevabımız tahmin değil, değerlendirme olur.'
                    : 'A generic name-and-phone form produces nothing but “we will get back to you”. With cargo, ports and laycan in hand, our first reply is an assessment rather than a guess.'
                }
              />
              <Photo image="grain-hold-arm" locale={locale} ratio="aspect-[4/3]" className="mt-8" />
            </aside>
          </div>
        </Container>
      </Section>
    </>
  )
}

export function MarineAssistanceRequestPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageHero
        locale={locale}
        pageKey="marineAssistance"
        eyebrow={ui.emergencyLine[locale]}
        title={
          locale === 'tr'
            ? 'Deniz destek talebi — durumu paylaşın, değerlendirmeye başlayalım'
            : 'Marine assistance request — share the situation and we will start assessing'
        }
        lead={
          locale === 'tr'
            ? 'Acil bir durum varsa önce telefonla arayın; formu sonra doldurabilirsiniz. Dakikalar sonradan telafi edilemeyen tek kaynaktır.'
            : 'If the situation is urgent, call first and complete the form afterwards. Minutes are the one resource that cannot be recovered later.'
        }
        meta={[
          { term: ui.emergencyLine[locale], value: site.contact.phone247 },
          { term: locale === 'tr' ? 'E-posta' : 'Email', value: site.contact.email },
        ]}
        image="port-night"
      />

      {/* Acil arama seridi - form doldurmadan once telefon */}
      <div className="bg-signal">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-[0.9375rem] leading-snug font-medium text-navy-950">
              {locale === 'tr'
                ? 'Can, mal veya çevre güvenliği risk altındaysa formu doldurmayın — doğrudan arayın.'
                : 'If life, property or the environment is at risk, do not fill in the form — call directly.'}
            </p>
            <a
              href={`tel:${site.contact.phone247.replace(/\s/g, '')}`}
              className="shrink-0 bg-navy-950 px-6 py-3.5 font-mono text-sm font-semibold text-white transition-opacity hover:opacity-85"
            >
              {site.contact.phone247}
            </a>
          </div>
        </Container>
      </div>

      <Section tone="light">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_20rem] lg:gap-20">
            <RequestForm
              locale={locale}
              groups={assistanceForm}
              action={submitAssistanceRequest}
              accent="signal"
            />
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <SideNote
                locale={locale}
                title={locale === 'tr' ? 'Bilgi eksikse bekletmeyin' : 'Do not hold back on missing detail'}
                body={
                  locale === 'tr'
                    ? 'Gemi adı, IMO ve pozisyon değerlendirmeye başlamak için yeterlidir. Kalan alanları bildiğiniz kadar doldurun; eksik bilgi talebinizi geciktirmemelidir.'
                    : 'Vessel name, IMO and position are enough to start. Fill in the rest as far as you know it; incomplete detail should never delay the request.'
                }
              />
              <SideNote
                locale={locale}
                className="mt-6"
                title={locale === 'tr' ? 'Ekleyebilecekleriniz' : 'Useful attachments'}
                body={
                  locale === 'tr'
                    ? 'AIS ekran görüntüsü, genel yerleşim planı, hasar fotoğrafı, sörvey raporu veya liman otoritesi yazışması.'
                    : 'An AIS screenshot, general arrangement plan, damage photographs, a survey report or port authority correspondence.'
                }
              />
            </aside>
          </div>
        </Container>
      </Section>
    </>
  )
}

function SideNote({
  locale,
  title,
  body,
  className = '',
}: {
  locale: Locale
  title: string
  body: string
  className?: string
}) {
  return (
    <div className={`border-l-2 border-navy-700 bg-navy-100/40 py-5 pl-5 ${className}`}>
      <h3 className="text-sm font-semibold text-navy-950">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-navy-950/65">{body}</p>
    </div>
  )
}
