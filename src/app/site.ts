// Shared contact / identity constants used across pages and chrome.
export const SITE_URL = 'https://hunterjohnstone.com'

export const EMAIL = 'hunterjohnst1@gmail.com'
export const EMAIL_LINK = `mailto:${EMAIL}`
export const emailLink = (subject: string) =>
  `${EMAIL_LINK}?subject=${encodeURIComponent(subject)}`
export const PHONE_NUMBER_DISPLAY = '+61 448 817 307'
export const PHONE_LINK = 'tel:+61448817307'
export const WHATSAPP_LINK = 'https://wa.me/+61448817307'
export const GITHUB_LINK = 'https://github.com/hunterjohnstone'
export const ABN_DISPLAY = '96 312 056 746'
