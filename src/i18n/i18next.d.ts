import 'i18next'
import type enCommon from './locales/en/common.json'
import type enPortfolio from './locales/en/portfolio.json'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common'
    resources: {
      common: typeof enCommon
      portfolio: typeof enPortfolio
    }
  }
}
