import { useEffect, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../components/SectionHeading'

interface Testimonial {
  id: number
  name: string
  message: string
  submittedAt: string
}

function isTestimonial(value: unknown): value is Testimonial {
  if (typeof value !== 'object' || value === null) return false
  return (
    'id' in value &&
    typeof value.id === 'number' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'message' in value &&
    typeof value.message === 'string' &&
    'submittedAt' in value &&
    typeof value.submittedAt === 'string'
  )
}

const visitStorageKey = 'portfolio:view-session:v1'

function getVisitId() {
  let visitId = sessionStorage.getItem(visitStorageKey)
  if (!visitId) {
    visitId = crypto.randomUUID()
    sessionStorage.setItem(visitStorageKey, visitId)
  }
  return visitId
}

export function TestimonialsSection() {
  const { i18n, t } = useTranslation('portfolio')
  const [viewCount, setViewCount] = useState<number | null>(null)
  const [viewCountFailed, setViewCountFailed] = useState(false)
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [testimonialsLoading, setTestimonialsLoading] = useState(true)
  const [testimonialsFailed, setTestimonialsFailed] = useState(false)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submissionStatus, setSubmissionStatus] = useState<'success' | 'error' | null>(null)

  useEffect(() => {
    let active = true

    async function loadTestimonials() {
      try {
        const response = await fetch('/api/testimonials')
        if (!response.ok) throw new Error('Unable to load testimonials')
        const body: unknown = await response.json()
        if (!Array.isArray(body) || !body.every(isTestimonial)) {
          throw new Error('Unexpected testimonials response')
        }
        if (active) setTestimonials(body)
      } catch {
        if (active) setTestimonialsFailed(true)
      } finally {
        if (active) setTestimonialsLoading(false)
      }
    }

    async function recordVisit() {
      try {
        const visitorId = getVisitId()
        const response = await fetch('/api/views', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ visitorId }),
        })
        if (!response.ok) throw new Error('Unable to record visit')
        const body: unknown = await response.json()
        if (
          typeof body !== 'object' ||
          body === null ||
          !('count' in body) ||
          typeof body.count !== 'number' ||
          !Number.isSafeInteger(body.count)
        ) {
          throw new Error('Unexpected view count response')
        }
        if (active) setViewCount(body.count)
      } catch {
        if (active) setViewCountFailed(true)
      }
    }

    void loadTestimonials()
    void recordVisit()
    return () => {
      active = false
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setSubmissionStatus(null)
    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message }),
      })
      if (!response.ok) throw new Error('Unable to submit testimonial')
      setName('')
      setMessage('')
      setSubmissionStatus('success')
    } catch {
      setSubmissionStatus('error')
    } finally {
      setSubmitting(false)
    }
  }

  const formattedCount = viewCount?.toLocaleString(i18n.resolvedLanguage ?? 'en')
  const dateFormatter = new Intl.DateTimeFormat(i18n.resolvedLanguage ?? 'en', {
    dateStyle: 'medium',
    calendar: 'gregory',
  })

  return (
    <section className="section-panel testimonials-panel" id="testimonials">
      <div className="testimonials-heading-row">
        <SectionHeading number="05" title={t('testimonials.title')} file={t('testimonials.file')} />
        <div aria-live="polite" className="view-counter">
          <span className="view-counter-label">{t('testimonials.views')}</span>
          <span className="view-counter-value">
            {viewCountFailed ? t('testimonials.viewsUnavailable') : formattedCount ?? '…'}
          </span>
        </div>
      </div>
      <p className="testimonials-intro">{t('testimonials.description')}</p>

      <div className="testimonials-grid">
        <div aria-live="polite" className="testimonial-list">
          {testimonialsLoading && <p className="testimonial-feedback">{t('testimonials.loading')}</p>}
          {testimonialsFailed && <p className="testimonial-feedback">{t('testimonials.loadError')}</p>}
          {!testimonialsLoading && !testimonialsFailed && testimonials.length === 0 && (
            <p className="testimonial-feedback">{t('testimonials.empty')}</p>
          )}
          {testimonials.map((testimonial) => (
            <figure className="testimonial-card" key={testimonial.id}>
              <blockquote>{testimonial.message}</blockquote>
              <figcaption>
                <span>{testimonial.name}</span>
                <time dateTime={testimonial.submittedAt}>
                  {dateFormatter.format(new Date(testimonial.submittedAt))}
                </time>
              </figcaption>
            </figure>
          ))}
        </div>

        <form className="testimonial-form" onSubmit={handleSubmit}>
          <h3>{t('testimonials.formTitle')}</h3>
          <label htmlFor="testimonial-name">{t('testimonials.name')}</label>
          <input
            autoComplete="name"
            id="testimonial-name"
            maxLength={80}
            onChange={(event) => setName(event.target.value)}
            required
            value={name}
          />
          <label htmlFor="testimonial-message">{t('testimonials.message')}</label>
          <textarea
            id="testimonial-message"
            maxLength={1000}
            onChange={(event) => setMessage(event.target.value)}
            required
            rows={5}
            value={message}
          />
          <button className="tactile-button button-primary" disabled={submitting} type="submit">
            {submitting ? t('testimonials.sending') : t('testimonials.submit')}
          </button>
          <p aria-live="polite" className="testimonial-form-status">
            {submissionStatus === 'success' && t('testimonials.submitSuccess')}
            {submissionStatus === 'error' && t('testimonials.submitError')}
          </p>
        </form>
      </div>
    </section>
  )
}
