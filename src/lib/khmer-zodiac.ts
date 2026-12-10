// Khmer Buddhist Era and Zodiac Utilities

export interface KhmerZodiacInfo {
  adYear: number;
  beYear: number;
  beYearKhmer: string;
  animal: {
    khmer: string;
    english: string;
    transcription: string;
    emoji: string;
  };
  sak: {
    khmer: string;
    english: string;
    number: number;
  };
  dayOfWeekKhmer: string;
  monthKhmer: string;
  formattedKhmer: string;
  /**
   * True when the Buddhist Era year is only an estimate. This happens when the
   * Gregorian year is missing from the verified Visak Bochea table AND the date
   * falls inside the moveable festival window (mid-April to end of May), where
   * the exact +543 / +544 boundary cannot be determined.
   */
  beYearIsApproximate: boolean;
}

export const KHMER_ANIMALS = [
  { khmer: 'ជូត', transcription: 'Chhor', english: 'Rat', emoji: '🐀' },
  { khmer: 'ឆ្លូវ', transcription: 'Chhlov', english: 'Ox', emoji: '🐂' },
  { khmer: 'ខាល', transcription: 'Khor', english: 'Tiger', emoji: '🐅' },
  { khmer: 'ថោះ', transcription: 'Thoh', english: 'Rabbit', emoji: '🐇' },
  { khmer: 'រោង', transcription: 'Rong', english: 'Dragon', emoji: '🐉' },
  { khmer: 'ម្សាញ់', transcription: 'Mhasanh', english: 'Snake', emoji: '🐍' },
  { khmer: 'មមី', transcription: 'Momee', english: 'Horse', emoji: '🐎' },
  { khmer: 'មមែ', transcription: 'Momea', english: 'Goat', emoji: '🐐' },
  { khmer: 'វក', transcription: 'Vork', english: 'Monkey', emoji: '🐒' },
  { khmer: 'រកា', transcription: 'Roka', english: 'Rooster', emoji: '🐓' },
  { khmer: 'ច', transcription: 'Chaw', english: 'Dog', emoji: '🐕' },
  { khmer: 'កុរ', transcription: 'Kor', english: 'Pig', emoji: '🐖' },
];

export const KHMER_SAK = [
  { khmer: 'សំរឹទ្ធិស័ក', english: 'Samriddhisak', number: 10 }, // remainder 0
  { khmer: 'ឯកស័ក', english: 'Ekasak', number: 1 },           // remainder 1
  { khmer: 'ទោស័ក', english: 'Dosak', number: 2 },            // remainder 2
  { khmer: 'ត្រីស័ក', english: 'Treisak', number: 3 },          // remainder 3
  { khmer: 'ចត្វាស័ក', english: 'Chatvasak', number: 4 },       // remainder 4
  { khmer: 'បញ្ចស័ក', english: 'Panjasak', number: 5 },        // remainder 5
  { khmer: 'ឆស័ក', english: 'Chhasak', number: 6 },           // remainder 6
  { khmer: 'សប្តស័ក', english: 'Saptasak', number: 7 },         // remainder 7
  { khmer: 'អដ្ឋស័ក', english: 'Atthasak', number: 8 },         // remainder 8
  { khmer: 'នព្វស័ក', english: 'Noppasak', number: 9 },         // remainder 9
];

export const KHMER_DAYS = [
  'ថ្ងៃអាទិត្យ', // Sunday
  'ថ្ងៃច័ន្ទ',    // Monday
  'ថ្ងៃអង្គារ',   // Tuesday
  'ថ្ងៃពុធ',     // Wednesday
  'ថ្ងៃព្រហស្បតិ៍', // Thursday
  'ថ្ងៃសុក្រ',    // Friday
  'ថ្ងៃសៅរ៍',    // Saturday
];

export const KHMER_MONTHS = [
  'មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា',
  'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'
];

import { toKhmerDigits } from './khmer-converter';

// Verified Cambodian Visak Bochea (វិសាខបូជា) dates, keyed by Gregorian year.
// Values are [monthIndex, day] with monthIndex 0-indexed (4 = May).
//
// In the Cambodian tradition the Buddhist Era (ព.ស.) advances by one year on the
// day AFTER Visak Bochea: on Visak Bochea itself the previous B.E. year still
// applies (+543) and the offset becomes +544 from the following day. Visak
// Bochea is a moveable lunar festival that falls between late April and late May,
// so the boundary has to be looked up per year.
//
// Sources for the boundary and the example dates:
//   - Ministry of Information (AKP): "Annual Visak Bochea Day to be Celebrated
//     This Weekend", 9 May 2025 — Visak Bochea 2025 = 11 May 2025.
//     https://www.information.gov.kh/articles/158448
//   - Cambodian 2026 public-holiday lists (Sub-Decree No. 167) — Visak Bochea
//     2026 = 1 May 2026; a Ministry of Labour Prakas dated 18 April 2024 (after
//     Khmer New Year, before Visak Bochea) is dated B.E. 2567 = 2024 + 543,
//     confirming the advance happens after Visak Bochea, not in April.
const VISAK_BOCHEA: Record<number, readonly [number, number]> = {
  2015: [4, 2],
  2016: [4, 20],
  2017: [4, 10],
  2018: [3, 29],
  2019: [4, 18],
  2020: [4, 6],
  2021: [3, 26],
  2022: [4, 15],
  2023: [4, 4],
  2024: [4, 22],
  2025: [4, 11],
  2026: [4, 1],
  2027: [4, 20],
};

// The moveable Visak Bochea window: Khmer New Year (mid-April) through the end
// of May. Visak Bochea always falls inside this range.
const KHMER_NEW_YEAR: readonly [number, number] = [3, 14]; // 14 April
const VISAK_WINDOW_END: readonly [number, number] = [4, 31]; // 31 May

// Lerng Sak (ឡើងស័ក / ថ្ងៃឡើងស័ក), the final day of the Khmer New Year
// celebration, when the Chula Sakarat (ចុល្លសករាជ) year — and therefore the Sak
// (ស័ក) — advances. This is a THIRD transition date, distinct from both the
// 12-animal zodiac (which advances at Khmer New Year) and the Buddhist Era
// (which advances the day after Visak Bochea). In the modern calendar Lerng Sak
// falls on 16 April.
const LERNG_SAK: readonly [number, number] = [3, 16]; // 16 April

/**
 * Resolves the Buddhist Era year for a Gregorian date.
 *
 * The B.E. year is `adYear + 543` up to and including Visak Bochea and
 * `adYear + 544` from the day after Visak Bochea.
 *
 * `approximate` is true only when the Gregorian year is missing from the
 * verified VISAK_BOCHEA table AND the date falls inside the moveable Visak
 * Bochea window — the one case where the +543 / +544 boundary cannot be
 * determined from the data available.
 */
function resolveBuddhistEra(
  adYear: number,
  month: number,
  day: number
): { beYear: number; approximate: boolean } {
  const visak = VISAK_BOCHEA[adYear];
  if (visak) {
    const [visakMonth, visakDay] = visak;
    const afterVisakBochea = month > visakMonth || (month === visakMonth && day > visakDay);
    return { beYear: adYear + (afterVisakBochea ? 544 : 543), approximate: false };
  }

  const [nyMonth, nyDay] = KHMER_NEW_YEAR;
  const beforeKhmerNewYear = month < nyMonth || (month === nyMonth && day < nyDay);
  if (beforeKhmerNewYear) {
    // Visak Bochea is always later in the year, so +543 is certain.
    return { beYear: adYear + 543, approximate: false };
  }

  const [windowMonth, windowDay] = VISAK_WINDOW_END;
  const afterVisakWindow = month > windowMonth || (month === windowMonth && day > windowDay);
  if (afterVisakWindow) {
    // Visak Bochea always falls before June, so +544 is certain.
    return { beYear: adYear + 544, approximate: false };
  }

  // Inside the moveable window the exact boundary is unknown for this year.
  // Return a best-effort value but flag it rather than guessing silently.
  return { beYear: adYear + 544, approximate: true };
}

/**
 * Calculates Buddhist Era (ព.ស.), Khmer Animal Zodiac and Sak for a given date
 */
export function getKhmerZodiacInfo(dateInput: Date | string): KhmerZodiacInfo {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  const adYear = date.getFullYear();
  const month = date.getMonth(); // 0-indexed (3 is April)
  const day = date.getDate();

  // The 12-animal zodiac (ឆ្នាំ) changes at Khmer New Year (mid-April).
  // Formula based on reference: 4 AD was Rat (ជូត); 2024 is Dragon (រោង).
  const isAfterKhmerNewYear = month > 3 || (month === 3 && day >= 14);
  const animalYear = isAfterKhmerNewYear ? adYear : adYear - 1;
  const animalIndex = ((animalYear - 4) % 12 + 12) % 12;
  const animal = KHMER_ANIMALS[animalIndex];

  // Buddhist Era (ព.ស.) is +543 up to and including Visak Bochea and +544 from
  // the day after Visak Bochea. See resolveBuddhistEra for the exact-year vs.
  // estimate handling.
  const { beYear, approximate: beYearIsApproximate } = resolveBuddhistEra(adYear, month, day);

  // Sak (ស័ក) is the last digit of the Chula Sakarat (ចុល្លសករាជ) year, not of
  // the Buddhist Era year. The Chula Sakarat year advances at Lerng Sak (mid
  // April), so it is date-aware and is NOT the same as `beYear - 1182`: during
  // the window from Lerng Sak up to the day after Visak Bochea the B.E. year has
  // not yet advanced (so `beYear - 1182` would be one short), while the Chula
  // Sakarat year already has. In steady state (after Visak Bochea) the identity
  // `chulaSakaratYear = beYear - 1182` holds.
  const [lerngSakMonth, lerngSakDay] = LERNG_SAK;
  const afterLerngSak = month > lerngSakMonth || (month === lerngSakMonth && day >= lerngSakDay);
  const chulaSakaratYear = adYear - (afterLerngSak ? 638 : 639);
  const sakIndex = chulaSakaratYear % 10;
  const sak = KHMER_SAK[sakIndex];

  const dayOfWeekKhmer = KHMER_DAYS[date.getDay()];
  const monthKhmer = KHMER_MONTHS[month];

  const beYearKhmer = toKhmerDigits(beYear);
  const formattedKhmer = `${dayOfWeekKhmer} ទី${toKhmerDigits(day)} ខែ${monthKhmer} ឆ្នាំ${toKhmerDigits(adYear)} (ព.ស. ${beYearKhmer}) ឆ្នាំ${animal.khmer} ${sak.khmer}`;

  return {
    adYear,
    beYear,
    beYearKhmer,
    animal,
    sak,
    dayOfWeekKhmer,
    monthKhmer,
    formattedKhmer,
    beYearIsApproximate,
  };
}
