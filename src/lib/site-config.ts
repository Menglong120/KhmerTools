/**
 * Site configuration and canonical base URL helper.
 * Defaults to the live custom domain URL: https://khmer-tool.sbs
 * Can be overridden via NEXT_PUBLIC_SITE_URL in production or when adding a custom domain.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://khmer-tool.sbs';

export const SITE_NAME = 'KhmerTools 🇰🇭';
export const SITE_TITLE =
  'KhmerTools 🇰🇭 | Khmer Numerals, Buddhist Era Dates & Cambodian Writing Tools';
export const SITE_DESCRIPTION =
  'Free Cambodian tools for writing Riel amounts in Khmer words, converting Gregorian dates to Buddhist Era (ព.ស.), cleaning Khmer Unicode and zero-width spaces, plus loan, tax, and everyday calculators that run in your browser.';

export const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || 'ca-pub-9240559538885165';

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'sambomenglong@gmail.com';
