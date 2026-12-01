import i18n from './index'

function getLocale() {
  return i18n.resolvedLanguage ?? 'en'
}

export function formatDate(value: Date, options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }) {
  return new Intl.DateTimeFormat(getLocale(), { calendar: 'gregory', ...options }).format(value)
}

export function formatTime(value: Date, options: Intl.DateTimeFormatOptions = { timeStyle: 'short' }) {
  return new Intl.DateTimeFormat(getLocale(), options).format(value)
}

export function formatNumber(value: number, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(getLocale(), options).format(value)
}

export function formatPercent(value: number, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(getLocale(), { style: 'percent', ...options }).format(value)
}

export function formatCurrency(value: number, currency: string, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(getLocale(), { style: 'currency', currency, ...options }).format(value)
}
