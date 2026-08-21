import { Container, Section, Photo } from './ui'
import { PageHero } from './PageHero'
import { RequestForm } from './forms/RequestForm'
import { submitQuoteRequest } from '@/lib/actions'
import { quoteForm } from '@/lib/requests'
import { site, type Locale } from '@/content/site'

export function QuoteRequestPage({ locale }: { locale: Locale }) {
  return (
    <>
      <PageHero
        locale={locale}
        pageKey="serviceRequest"
        eyebrow={locale === 'tr' ? 'Talep formu' : 'Request form'}
        title={
          locale === 'tr'
            ? 'Teknenizi anlatın, gerçekçi bir teklif verelim'
            : 'Tell us about your boat and we will quote realistically'
        }
        lead={
          locale === 'tr'
            ? 'Aşağıdaki bilgiler gerçekçi bir değerlendirme için gereken asgari çerçevedir. Bilmediğiniz alan varsa boş bırakın — tamamlayıcı soruları biz sorarız.'
            : 'The fields below are the minimum frame we need for a realistic assessment. Leave blank anything you do not know; we will come back with the follow-up questions.'
        }
        image="hero-delivery"
        meta={[
          { term: locale === 'tr' ? 'İlk dönüş' : 'First reply', value: locale === 'tr' ? 'Aynı iş günü' : 'Same working day' },
          { term: locale === 'tr' ? 'Doğrudan e-posta' : 'Direct email', value: site.contact.email },
        ]}
      />

      <Section tone="light">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_20rem] lg:gap-20">
            <RequestForm locale={locale} groups={quoteForm} action={submitQuoteRequest} />
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <SideNote
                title={locale === 'tr' ? 'Neden tekne bilgisi soruyoruz?' : 'Why we ask about the boat'}
                body={
                  locale === 'tr'
                    ? 'Ad-soyad-telefon isteyen bir form size “dönüş yapacağız” demekten başka bir şey üretmez. Boy, tip ve konum bilindiğinde ilk cevabımız tahmin değil, değerlendirme olur.'
                    : 'A form asking only for a name and number produces nothing but “we will get back to you”. With length, type and location in hand, our first reply is an assessment.'
                }
              />
              <SideNote
                className="mt-6"
                title={locale === 'tr' ? 'Ekleyebilecekleriniz' : 'Useful attachments'}
                body={
                  locale === 'tr'
                    ? 'Tekne fotoğrafı, son bakım raporu, sigorta poliçesi veya arızaya dair görüntü.'
                    : 'A photograph of the boat, the last service report, the insurance policy or an image of the fault.'
                }
              />
              <Photo image="story-delivery" locale={locale} ratio="aspect-[4/3]" className="mt-8" />
            </aside>
          </div>
        </Container>
      </Section>
    </>
  )
}

function SideNote({ title, body, className = '' }: { title: string; body: string; className?: string }) {
  return (
    <div className={`border-l-2 border-navy-700 bg-navy-100/40 py-5 pl-5 ${className}`}>
      <h3 className="text-sm font-semibold text-navy-950">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-navy-950/65">{body}</p>
    </div>
  )
}
