export interface GuideArticle {
  slug: string;
  title: {
    en: string;
    km: string;
  };
  summary: {
    en: string;
    km: string;
  };
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  category: 'khmer' | 'developer' | 'general';
  tags: string[];
  relatedToolSlugs: string[];
  sections: {
    id: string;
    title: {
      en: string;
      km: string;
    };
    content: {
      en: string;
      km: string;
    };
  }[];
}

const GUIDE_SOURCE: Omit<GuideArticle, 'readTime'>[] = [
  {
    slug: 'cambodian-riel-currency-and-number-system',
    title: {
      en: 'Complete Guide to Cambodian Riel (KHR) & Khmer Numerals',
      km: 'មគ្គុទ្ទេសក៍ពេញលេញអំពីប្រាក់រៀលខ្មែរ (KHR) និងប្រព័ន្ធលេខខ្មែរ',
    },
    summary: {
      en: 'An in-depth guide exploring the historical origins of Khmer numerals (០-៩), biquinary counting structures, official National Bank of Cambodia formatting rules, and invoice word spelling with worked examples.',
      km: 'ស្វែងយល់លម្អិតអំពីប្រភពដើមនៃលេខខ្មែរ រចនាសម្ព័ន្ធរាប់លេខ ក្បួនសរសេរជាពាក្យលើវិក្កយបត្រ និងការកំណត់ទម្រង់ប្រាក់រៀលតាមស្ដង់ដារធនាគារជាតិនៃកម្ពុជា។',
    },
    publishedAt: '2026-09-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'khmer',
    tags: ['Khmer Numerals', 'Cambodian Riel', 'Currency', 'Invoice Writing', 'Cambodia'],
    relatedToolSlugs: ['khmer-number-converter', 'khmer-text-utilities'],
    sections: [
      {
        id: 'historical-roots',
        title: {
          en: '1. Historical Origins: The Oldest Inscriptional Zero (K. 127)',
          km: '១. ប្រភពដើមប្រវត្តិសាស្ត្រ៖ លេខសូន្យដំបូងគេក្នុងសិលាចារឹក',
        },
        content: {
          en: 'Khmer numerals hold a revered position in the global history of mathematics. Archaeological inscriptions—most famously Stele K. 127 discovered at Sambor in Trapang Prei, Kratié Province, and dated to 605 Shaka Era (683 CE)—contain what mathematicians and epigraphers recognize as the earliest surviving material evidence of a decimal zero used as a positional placeholder.\n\nUnlike Roman numerals, which lacked a zero glyph and relied on additive-subtractive symbols (I, V, X, L, C), the ancient Khmer numeral system operated as a true base-10 positional notation. That continuous scribal tradition survived through Angkorian stone inscriptions, palm-leaf manuscripts (សាស្ត្រាស្លឹករឹត), and modern Unicode encoding. Today, the digits ០ through ៩ remain deeply embedded in Cambodian banknotes, government decrees, royal calendars, academic diplomas, and legal contracts.',
          km: 'លេខខ្មែរមានប្រវត្តិសាស្ត្រយ៉ាងយូរអង្វែង និងជាទីកត់សម្គាល់ក្នុងប្រវត្តិគណិតវិទ្យាពិភពលោក។ យោងតាមសិលាចារឹក K. 127 រកឃើញនៅត្រពាំងព្រៃ ខេត្តក្រចេះ ចុះកាលបរិច្ឆេទឆ្នាំ ៦៨៣ នៃគ្រិស្តសករាជ បានបង្ហាញពីតួលេខសូន្យដំបូងគេបង្អស់លើពិភពលោក។ តួលេខពី ០ ដល់ ៩ តំណាងឱ្យអត្តសញ្ញាណជាតិ និងត្រូវបានប្រើប្រាស់យ៉ាងខ្ជាប់ខ្ជួនរហូតមកដល់បច្ចុប្បន្ន។',
        },
      },
      {
        id: 'numeral-mapping',
        title: {
          en: '2. Arabic to Khmer Numeral Mapping & Biquinary Phonetics',
          km: '២. ការផ្គូផ្គងលេខអារ៉ាប់ទៅជាលេខខ្មែរ និងការបញ្ចេញសំឡេង',
        },
        content: {
          en: 'Every Western Arabic digit directly maps to an authentic Khmer Unicode glyph in the block U+17E0 through U+17E9:\n\n• 0 → ០ (soun / សូន្យ) — U+17E0\n• 1 → ១ (mouy / មួយ) — U+17E1\n• 2 → ២ (pi / ពីរ) — U+17E2\n• 3 → ៣ (bei / បី) — U+17E3\n• 4 → ៤ (buon / បួន) — U+17E4\n• 5 → ៥ (pram / ប្រាំ) — U+17E5\n• 6 → ៦ (pram mouy / ប្រាំមួយ) — U+17E6\n• 7 → ៧ (pram pi / ប្រាំពីរ) — U+17E7\n• 8 → ៨ (pram bei / ប្រាំបី) — U+17E8\n• 9 → ៩ (pram buon / ប្រាំបួន) — U+17E9\n\nNotice how spoken Khmer uses a biquinary (base-5 / base-10 hybrid) linguistic architecture. While the written digits are purely base-10, the spoken names for 6 through 9 literally compound "ប្រាំ" (5) with 1 through 4. This linguistic structure reflects ancient finger-counting systems shared across Austroasiatic languages. Similarly, multiples of ten from 30 to 90 retain historical Thai/Chinese loan-influenced roots alongside native Khmer compounds: ម្ភៃ (20), សាមសិប (30), សែសិប (40), ហាសិប (50), ហុកសិប (60), ចិតសិប (70), ប៉ែតសិប (80), and កៅសិប (90).',
          km: 'លេខអារ៉ាប់នីមួយៗត្រូវនឹងតួអក្សរយូនីកូដខ្មែរចាប់ពី U+17E0 ដល់ U+17E9៖ ០ (សូន្យ), ១ (មួយ), ២ (ពីរ), ៣ (បី), ៤ (បួន), ៥ (ប្រាំ), ៦ (ប្រាំមួយ), ៧ (ប្រាំពីរ), ៨ (ប្រាំបី), ៩ (ប្រាំបួន)។ ការរាប់លេខខ្មែរមានលក្ខណៈពិសេសដោយប្រើប្រព័ន្ធគោល ៥ បូកបន្ថែម។',
        },
      },
      {
        id: 'large-numbers',
        title: {
          en: '3. Large Scales, Grouping & Worked Spelling Examples',
          km: '៣. ការរាប់លេខខ្ទង់ធំៗ និងឧទាហរណ៍ការសរសេរជាពាក្យ',
        },
        content: {
          en: 'In contrast to English, which groups large integers strictly by powers of 1,000 (thousand, million, billion), Khmer retains dedicated place-value words for each power of 10 up to one million:\n\n• 10 — ដប់ (Dop)\n• 100 — រយ (Roy)\n• 1,000 — ពាន់ (Poan)\n• 10,000 — ម៉ឺន (Meun)\n• 100,000 — សែន (Saen)\n• 1,000,000 — លាន (Lean)\n• 10,000,000 — កោដិ (Kaot — traditional) or ដប់លាន (ten million — modern banking)\n\nWorked Examples (Chuon Nath Standard):\n1. 4,500 KHR → "បួនពាន់ប្រាំរយរៀល" (Four thousand five hundred Riel)\n2. 125,000 KHR → "មួយសែនពីរម៉ឺនប្រាំពាន់រៀល" (One hundred-thousand, two ten-thousands, five thousand Riel)\n3. 2,350,000 KHR → "ពីរលានបីសែនប្រាំម៉ឺនរៀល"\n\nIn modern commercial accounting, bankers often break numbers above one million using "លាន" as a multiplier (for instance, 15,000,000 becomes "ដប់ប្រាំលាន") rather than mixing "កោដិ", because "លាន" maps cleanly to Western million-based accounting columns.',
          km: 'ភាសាខ្មែរមានពាក្យសម្គាល់ខ្ទង់ច្បាស់លាស់៖ ដប់ (10), រយ (100), ពាន់ (1,000), ម៉ឺន (10,000), សែន (100,000), លាន (1,000,000) និងកោដិ (10,000,000)។ ការយល់ដឹងអំពីខ្ទង់ទាំងនេះមានសារៈសំខាន់ណាស់ក្នុងការធ្វើកិច្ចសន្យា ឯកសារគណនេយ្យ និងធនាគារ។',
        },
      },
      {
        id: 'riel-currency-rules',
        title: {
          en: '4. Official Currency Formatting: The Cambodian Riel (KHR / ៛)',
          km: '៤. ក្បួនកំណត់ទម្រង់រូបិយវត្ថុជាតិ៖ ប្រាក់រៀលខ្មែរ (៛)',
        },
        content: {
          en: 'The National Bank of Cambodia (NBC) administers the Cambodian Riel, denoted by the Unicode currency symbol ៛ (U+17DB) and ISO 4217 code KHR. Because modern retail Riel notes start at 100៛ and extend to 50,000៛ and 100,000៛, everyday cash transactions involve integers in the thousands and tens of thousands without fractional sen (កាក់).\n\nUnder Cambodian tax and commercial banking practices:\n• Formal Invoices & Tax Declarations: Registered VAT enterprises must issue tax invoices displaying totals in Cambodian Riel using the official NBC exchange rate, often alongside US Dollar equivalents.\n• Bank Cheques & Contracts: Legal agreements and bank cheques require amounts to be written in full Khmer words ("ចំនួនទឹកប្រាក់ជាអក្សរ") with zero-ambiguity spelling so a single digit typo cannot alter 100,000៛ into 1,000,000៛.\n• Separator Conventions: Formal Khmer documents commonly follow the Western comma thousands separator (e.g., 1,250,000 ៛ or ១,២៥០,០០០ ៛), though older European-influenced accounting ledgers occasionally use periods for thousands and commas for decimals.',
          km: 'ធនាគារជាតិនៃកម្ពុជា (NBC) គ្រប់គ្រងរូបិយប័ណ្ណជាតិប្រាក់រៀល ដែលមានសញ្ញាសម្គាល់ ៛ (U+17DB)។ ក្នុងការចេញមូលប្បទានប័ត្រ (Cheque) វិក្កយបត្រផ្លូវការ និងលិខិតប្រកាសពន្ធ ច្បាប់តម្រូវឱ្យសរសេរចំនួនទឹកប្រាក់ជាពាក្យអក្សរខ្មែរឱ្យបានពេញលេញ។',
        },
      },
      {
        id: 'common-spelling-mistakes',
        title: {
          en: '5. Common Khmer Number Spelling Pitfalls to Avoid',
          km: '៥. កំហុសញឹកញាប់ក្នុងការសរសេរលេខខ្មែរជាអក្សរ',
        },
        content: {
          en: 'Even native speakers occasionally make errors when transcribing large numbers onto cheques or legal deeds. Keep these practical rules in mind:\n\n1. Never write "មួយដប់" for 10 or "មួយរយ" vs "រយ": For 10, write simply "ដប់" (or "ដប់..." in teens like ដប់មួយ for 11). For 100, always include "មួយ" ("មួយរយ"), and similarly "មួយពាន់" (1,000), "មួយម៉ឺន" (10,000), "មួយសែន" (100,000), and "មួយលាន" (1,000,000).\n2. Handling Zeroes in the Middle: Unlike English ("one thousand and five"), Khmer omits silent zero place-holders completely. 1,005 is "មួយពាន់ប្រាំ" (never "មួយពាន់សូន្យរយ...").\n3. Ending with "គត់": When writing exact currency sums on cheques, appending "គត់" (koat, meaning "exact/only", similar to English "only") prevents anyone from appending extra words after your amount—for example, "ប្រាំសែនរៀលគត់".',
          km: 'ដើម្បីជៀសវាងកំហុសលើវិក្កយបត្រ និងសែកធនាគារ៖ សម្រាប់លេខ ១០ សរសេរថា "ដប់" មិនមែន "មួយដប់" ទេ។ លេខសូន្យនៅកណ្តាលមិនបាច់អានទេ (១០០៥ អានថា មួយពាន់ប្រាំ) ហើយគួរបន្ថែមពាក្យ "គត់" នៅខាងចុងចំនួនទឹកប្រាក់។',
        },
      },
    ],
  },
  {
    slug: 'understanding-buddhist-era-calendar',
    title: {
      en: 'Understanding the Buddhist Era (B.E.) Calendar in Cambodia',
      km: 'ស្វែងយល់អំពីកាលបរិច្ឆេទពុទ្ធសករាជ (ព.ស.) នៅប្រទេសកម្ពុជា',
    },
    summary: {
      en: 'Explore the computational logic behind the Cambodian Buddhist Era calendar, the 543 vs 544-year Gregorian offset, Chhankitek lunar-solar intercalation, the 12 Khmer animal zodiacs, and national holidays.',
      km: 'ស្វែងយល់ពីរបៀបគណនាឆ្នាំពុទ្ធសករាជ ការគណនាគម្លាត ៥៤៣ ឬ ៥៤៤ ឆ្នាំជាមួយគ្រិស្តសករាជ ឆ្នាំសត្វទាំង ១២ និងកាលបរិច្ឆេទបុណ្យប្រពៃណីជាតិសំខាន់ៗ។',
    },
    publishedAt: '2026-09-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'khmer',
    tags: ['Buddhist Era', 'Calendar', 'B.E.', 'Khmer New Year', 'Astronomy', 'Cambodia'],
    relatedToolSlugs: ['khmer-date-converter', 'date-calculator'],
    sections: [
      {
        id: 'what-is-be',
        title: {
          en: '1. What is the Buddhist Era (B.E.) and Its Historical Epoch?',
          km: '១. តើអ្វីជាពុទ្ធសករាជ (ព.ស.)?',
        },
        content: {
          en: 'The Buddhist Era (B.E., known in Khmer as ពុទ្ធសករាជ — "Putheak Sakaraj", abbreviated ព.ស.) is the traditional historical calendar epoch used across Cambodia, Thailand, Laos, Sri Lanka, and Myanmar. The epoch counts years elapsed since the Parinirvana (final passing) of Siddhartha Gautama Buddha in Kusinara, traditionally dated by Theravada reckoning to 544/543 BCE.\n\nIn modern Cambodia, official government correspondence, Royal Decrees (ព្រះរាជក្រឹត្យ), Ministry announcements, monastery plaques, and academic certificates routinely print the full Chhankitek (ចន្ទគតិ) lunar date and Buddhist Era year right beside the international Gregorian (Common Era / គ.ស.) date. Understanding how the two calendars align is indispensable for anyone reading Cambodian legal documents, birth records, or cultural publications.',
          km: 'ពុទ្ធសករាជ (ព.ស.) គឺជាប្រព័ន្ធកាលបរិច្ឆេទប្រពៃណីដែលត្រូវបានប្រើប្រាស់យ៉ាងទូលំទូលាយក្នុងបណ្តាប្រទេសកាន់ព្រះពុទ្ធសាសនាថេរវាទ រួមមានកម្ពុជា ថៃ ឡាវ និងភូមា។ នៅកម្ពុជា ឯកសាររដ្ឋបាល និងព្រះរាជក្រឹត្យតែងតែប្រើកាលបរិច្ឆេទពុទ្ធសករាជគួបផ្សំជាមួយគ្រិស្តសករាជ។',
        },
      },
      {
        id: 'conversion-logic',
        title: {
          en: '2. The Conversion Formula: Why Cambodia Uses Both +543 and +544',
          km: '២. រូបមន្តគណនា៖ មូលហេតុដែលកម្ពុជាប្រើគម្លាត ៥៤៣ និង ៥៤៤ ឆ្នាំ',
        },
        content: {
          en: 'Many travelers and developers assume Buddhist Era conversion is always a static +543 offset (as practiced in Thailand since 1941, where the civil B.E. year turns over on January 1st). In Cambodia, however, the traditional Buddhist Era year does NOT increment on January 1st or even at Khmer New Year in April!\n\nInstead, the Cambodian B.E. year increments on the 1st waning moon day of the month of Visak (១រោច ខែពិសាខ)—the day immediately following Visak Bochea (វិសាខបូជា, typically falling in May):\n\n• From January 1st up to Visak Bochea (roughly Jan–May): B.E. = CE + 543.\n• From 1 Roch Visak through December 31st (roughly May–Dec): B.E. = CE + 544.\n\nWorked Example for 2026:\n• On February 14, 2026 (before Visak Bochea): 2026 + 543 = B.E. 2569 (ព.ស. ២៥៦៩).\n• On April 14, 2026 (Khmer New Year): The zodiac animal advances, yet the B.E. year remains ព.ស. ២៥៦៩ until Visak Bochea!\n• On November 15, 2026 (after Visak Bochea): 2026 + 544 = B.E. 2570 (ព.ស. ២៥៧០).',
          km: 'នៅប្រទេសថៃ គេផ្លាស់ប្តូរឆ្នាំពុទ្ធសករាជនៅថ្ងៃទី ១ មករា ដោយបូក ៥៤៣ ជានិច្ច។ ប៉ុន្តែនៅកម្ពុជា ឆ្នាំពុទ្ធសករាជផ្លាស់ប្តូរនៅថ្ងៃ ១រោច ខែពិសាខ (ក្រោយបុណ្យវិសាខបូជា)។ ដូច្នេះ ចាប់ពីខែមករាដល់វិសាខបូជា ព.ស. = គ.ស. + ៥៤៣ ហើយក្រោយវិសាខបូជាដល់ខែធ្នូ ព.ស. = គ.ស. + ៥៤៤។',
        },
      },
      {
        id: 'lunar-solar-mechanics',
        title: {
          en: '3. Chhankitek Mechanics: Lunar Months, Waxing/Waning & Leap Months',
          km: '៣. រចនាសម្ព័ន្ធចន្ទគតិខ្មែរ៖ ខ្នើត រនោច និងឆ្នាំលើកខែ (អធិកមាស)',
        },
        content: {
          en: 'Cambodia\'s traditional Chhankitek (ចន្ទគតិ) is a lunisolar calendar—meaning months track the synodic phases of the Moon while years remain synchronized with the solar seasons via mathematical leap adjustments:\n\n• 12 Lunar Months: មិគសិរ (Migasir), បុស្ស (Buss), មាឃ (Meak), ផល្គុន (Phalkun), ចេត្រ (Chaet), ពិសាខ (Visak), ជេស្ឋ (Ches), អាសាឍ (Asadh), ស្រាពណ៍ (Srap), ភទ្របទ (Photrobot), អស្សុជ (Assoch), and កត្តិក (Kadeuk). Odd-numbered months have 29 days; even-numbered months have 30 days.\n• Waxing & Waning Phases: Each month splits into 15 waxing days (ខ្នើត — កើត, ១កើត to ១៥កើត Full Moon) and 14 or 15 waning days (រនោច — រោច, ១រោច to ១៤/១៥រោច New Moon).\n• Intercalary Adjustments: Because 12 lunar months total only 354 days (~11 days short of a 365.24-day solar year), Cambodian astronomers insert an extra 30-day month called Adhikameas (អធិកមាស — repeating អាសាឍ as បឋមាសាឍ and ទុតិយាសាឍ) roughly 7 times every 19 years, or add an extra 30th day to ជេស្ឋ (Adhikavarea / អធិកវារៈ) to keep festivals aligned with monsoon agriculture.',
          km: 'ប្រតិទិនចន្ទគតិខ្មែរមាន ១២ ខែ ដោយខែសេសមាន ២៩ ថ្ងៃ និងខែគូមាន ៣០ ថ្ងៃ បែងចែកជាខ្នើត (១កើត ដល់ ១៥កើត) និងរនោច (១រោច ដល់ ១៤/១៥រោច)។ ដើម្បីឱ្យត្រូវតាមរដូវកាល ឆ្នាំខ្លះមានការលើកខែអាសាឍពីរដងហៅថា អធិកមាស។',
        },
      },
      {
        id: 'zodiac-and-holidays',
        title: {
          en: '4. The 12-Year Animal Zodiac Cycle & Traditional Observances',
          km: '៤. ឆ្នាំសត្វទាំង ១២ និងពិធីបុណ្យប្រពៃណីសំខាន់ៗ',
        },
        content: {
          en: 'Unlike the B.E. year which turns in May, the Cambodian 12-year animal zodiac (ឆ្នាំទាំង ១២) transitions during Choul Chnam Thmey (Khmer New Year) in mid-April, calculated from the solar entry into Aries (មហាសង្ក្រាន្ត):\n\n1. ជូត (Rat) • 2. ឆ្លូវ (Ox) • 3. ខាល (Tiger) • 4. ថោះ (Rabbit) • 5. រោង (Dragon) • 6. ម្សាញ់ (Snake) • 7. មមី (Horse) • 8. មមែ (Goat) • 9. វក (Monkey) • 10. រកា (Rooster) • 11. ច (Dog) • 12. កុរ (Pig).\n\nMajor cultural observances tied to the lunar calendar include:\n• Meak Bochea (១៥កើត ខែមាឃ): Commemorating the spontaneous assembly of 1,250 enlightened monks.\n• Choul Chnam Thmey (April 13–16): Three-day New Year celebration (Maha Sangkran, Wanabat, Loeung Sak).\n• Visak Bochea (១៥កើត ខែពិសាខ): Honoring the birth, enlightenment, and Parinirvana of the Buddha.\n• Pchum Ben (១រោច ដល់ ១៥រោច ខែភទ្របទ): 15-day ancestor remembrance period.\n• Water Festival / Bon Om Touk (១៤កើត ដល់ ១រោច ខែកត្តិក): Celebrating the end of the monsoon and reversal of the Tonle Sap River.',
          km: 'ឆ្នាំសត្វទាំង ១២ ផ្លាស់ប្តូរនៅថ្ងៃចូលឆ្នាំថ្មីប្រពៃណីជាតិ (ខែមេសា)។ ពិធីបុណ្យសំខាន់ៗរួមមាន មាឃបូជា ចូលឆ្នាំខ្មែរ វិសាខបូជា បុណ្យភ្ជុំបិណ្ឌ និងព្រះរាជពិធីបុណ្យអុំទូក។',
        },
      },
      {
        id: 'software-and-legal-use-cases',
        title: {
          en: '5. Practical Rules for Software Developers & Legal Documents',
          km: '៥. គន្លឹះជាក់ស្តែងសម្រាប់អ្នកសរសេរកម្មវិធី និងឯកសារច្បាប់',
        },
        content: {
          en: 'If you are building Cambodian HR, school management, or government compliance software, never assume a constant `+543` formula works year-round. Always check whether a date falls before or after Visak Bochea, because Visak Bochea moves each year on the Gregorian calendar (falling anywhere between late April and late May).\n\nFor example, Visak Bochea fell on May 11 in 2025 and on May 1 in 2026. In 2026 that means April 30 is still `ព.ស. ២៥៦៩` (2026 + 543), while May 2 is already `ព.ស. ២៥៧០` (2026 + 544). Checking the Visak Bochea date for the year in question, or using KhmerTools\' Khmer Date Converter, helps official correspondence, graduation certificates, and court filings print the correct Buddhist Era year.',
          km: 'សម្រាប់អ្នកអភិវឌ្ឍន៍កម្មវិធីរដ្ឋបាល ឬសាលារៀន ត្រូវពិនិត្យកាលបរិច្ឆេទវិសាខបូជានៃឆ្នាំនីមួយៗ ព្រោះវាប្រែប្រួលរវាងចុងខែមេសា និងចុងខែឧសភា ដើម្បីធានាថាការគណនាឆ្នាំពុទ្ធសករាជលើសញ្ញាបត្រ ឬលិខិតផ្លូវការមិនខុសមួយឆ្នាំ។',
        },
      },
    ],
  },
  {
    slug: 'client-side-privacy-guide-for-developer-tools',
    title: {
      en: 'Client-Side Security Guide: Why In-Browser Tools Protect Your Sensitive Data',
      km: 'សុវត្ថិភាពទិន្នន័យលើ Browser៖ មូលហេតុដែលឧបករណ៍ដំណើរការលើម៉ាស៊ីនអ្នកប្រើប្រាស់មានសុវត្ថិភាពខ្ពស់',
    },
    summary: {
      en: 'Learn how modern browser sandboxes, JavaScript engines, and Web Crypto APIs enable private 100% client-side developer utilities that eliminate server data leaks for API keys, JWTs, and JSON payloads.',
      km: 'ស្វែងយល់ពីរបៀបដែលបច្ចេកវិទ្យាទំនើបជួយការពារទិន្នន័យសម្ងាត់របស់អ្នក ដូចជា API Key, JSON payload, និង Token ដោយមិនចាំបាច់ផ្ញើទៅកាន់ម៉ាស៊ីនមេខាងក្រៅ។',
    },
    publishedAt: '2026-09-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'developer',
    tags: ['Security', 'Privacy', 'Client-Side', 'Developer Tools', 'Web Security'],
    relatedToolSlugs: ['json-formatter', 'jwt-decoder', 'uuid-generator', 'password-generator'],
    sections: [
      {
        id: 'server-risks',
        title: {
          en: '1. The Unseen Vulnerabilities of Server-Side Online Converters',
          km: '១. ហានិភ័យនៃគេហទំព័រដែលដំណើរការទិន្នន័យលើ Server',
        },
        content: {
          en: 'Every day, software engineers and office professionals paste sensitive payloads into search-discovered web utilities: production JSON logs containing user emails, JSON Web Tokens (JWTs) carrying internal user roles, Base64-encoded API credentials, or financial loan numbers. Unfortunately, many legacy online tools process inputs via remote backend APIs.\n\nWhen a website transmits your input over POST requests to a remote server, three major risks immediately arise:\n1. Access & Error Logs: Web servers, reverse proxies, and APM tools (such as debug request loggers) often record incoming payloads verbatim for debugging or analytics.\n2. Silent Third-Party Telemetry: Unscrupulous "free" utilities may harvest pasted API keys, private keys, or customer PII to resell or train external models.\n3. Post-Breach Exposure: Even well-intentioned services can suffer misconfigured cloud buckets or compromised servers, exposing historical user payloads months later.',
          km: 'នៅពេលអ្នកអភិវឌ្ឍន៍ចម្លងកូដ JSON ដែលមាន Header សម្ងាត់ ឬទិន្នន័យអតិថិជនទៅកាន់គេហទំព័រដែលដំណើរការលើ Server ទិន្នន័យទាំងនោះអាចត្រូវបានរក្សាទុកក្នុង Server Log ឬប្រឈមនឹងការលួចទិន្នន័យ (Data Breach) ដោយមិនដឹងខ្លួន។',
        },
      },
      {
        id: 'browser-execution',
        title: {
          en: '2. Inside Zero-Knowledge In-Browser Architecture',
          km: '២. ស្ថាបត្យកម្មកុំព្យូទ័រលើ Browser ដោយមិនបញ្ជូនទិន្នន័យ (Zero-Knowledge)',
        },
        content: {
          en: 'Modern web browsers are full-featured application runtimes capable of executing complex parsing, cryptography, and image rendering without ever contacting a backend server. KhmerTools is built on three strict architectural guarantees:\n\n• Zero Network Egress for User Inputs: Every tool—including the JSON Formatter, JWT Decoder, Base64 Converter, QR Code Generator, and Khmer Number Converter—runs purely inside your browser\'s JavaScript V8/SpiderMonkey/JavaScriptCore sandbox. Your text never leaves device RAM.\n• Hardware-Backed Web Cryptography API: Security-critical generators (Password Generator and UUID v4 Generator) call `window.crypto.getRandomValues()`, reading high-entropy randomness directly from your OS kernel rather than predictable pseudo-random math or remote server seeds.\n• Zero-Persistence Guarantees: We do not store pasted payloads in databases, cookies, or `localStorage`. Only harmless UI preferences (light/dark theme and EN/KM language selection) are stored locally.',
          km: 'KhmerTools ត្រូវបានបង្កើតឡើងដោយឈរលើគោលការណ៍សុវត្ថិភាពដាច់ខាត៖ មិនបញ្ជូនទិន្នន័យទៅក្រៅ (Zero Network Egress), ប្រើប្រាស់ Web Cryptography API ផ្ទាល់ពីប្រព័ន្ធប្រតិបត្តិការ និងមិនរក្សាទុកទិន្នន័យអ្នកប្រើប្រាស់ឡើយ។',
        },
      },
      {
        id: 'jwt-and-secret-hygiene',
        title: {
          en: '3. Practical Operational Security When Inspecting Tokens & Payloads',
          km: '៣. ទម្លាប់សុវត្ថិភាពពេលពិនិត្យ Token និងទិន្នន័យផ្ទាល់ខ្លួន',
        },
        content: {
          en: 'Even when using trusted client-side utilities, security-conscious developers should follow strict operational hygiene:\n\n1. Never Paste Live Production Signing Secrets: When debugging a JWT with our JWT Decoder, paste only the token string (header.payload.signature) to inspect claims—never paste your server\'s private HMAC secret or RSA private key into any third-party webpage.\n2. Redact Production PII Before Testing: Replace real customer phone numbers, national IDs, or bank account numbers with synthetic dummy strings when formatting complex JSON fixtures.\n3. Watch Browser Extensions: Remember that third-party browser extensions with "read and change all your data on all websites" permissions can still inspect DOM inputs on any site. Use a clean browser profile or Incognito window when inspecting sensitive staging tokens.',
          km: 'ទោះបីជាប្រើឧបករណ៍ដែលដំណើរការលើ Browser ក៏ដោយ អ្នកគួរជៀសវាងការបញ្ចូល Private Key ពិតប្រាកដនៃប្រព័ន្ធ Production និងគួរប្រើ Incognito Window ប្រសិនបើកុំព្យូទ័រមានដំឡើង Extension ច្រើន។',
        },
      },
      {
        id: 'audit-tips',
        title: {
          en: '4. How to Audit Any Web Tool in 30 Seconds Using DevTools',
          km: '៤. របៀបត្រួតពិនិត្យសុវត្ថិភាពដោយខ្លួនឯងក្នុង Browser DevTools',
        },
        content: {
          en: 'You never have to take a developer\'s privacy claim on faith. You can independently verify KhmerTools\' zero-egress behavior in less than thirty seconds:\n\n1. Open your desired tool page on khmer-tool.sbs and press `F12` (or `Ctrl+Shift+I` / `Cmd+Option+I`) to open Browser Developer Tools.\n2. Switch to the **Network** tab and click the Clear (🚫) icon to empty initial page-load entries. Optionally filter by **Fetch/XHR**.\n3. Paste a test JSON payload, JWT string, or secret password config and click Format/Decode/Generate.\n4. Observe the Network log: you will see **zero outgoing requests** containing your data. You can even enable **Offline** mode in the Network throttling dropdown and verify every tool continues working instantaneously.',
          km: 'អ្នកអាចផ្ទៀងផ្ទាត់សុវត្ថិភាពដោយខ្លួនឯងបានយ៉ាងងាយស្រួល៖ ចុច F12 បើក DevTools -> ចូលផ្ទាំង Network -> សាកល្បងបញ្ចូលទិន្នន័យក្នុងឧបករណ៍ណាមួយ។ អ្នកនឹងឃើញថាគ្មាន Network Request ណាមួយត្រូវបានបញ្ជូនចេញទៅក្រៅឡើយ។',
        },
      },
      {
        id: 'enterprise-compliance-benefits',
        title: {
          en: '5. Why Zero-Egress Web Utilities Matter for Corporate & Banking Teams',
          km: '៥. សារៈសំខាន់នៃឧបករណ៍ Zero-Egress សម្រាប់ក្រុមហ៊ុន និងស្ថាប័នធនាគារ',
        },
        content: {
          en: 'In regulated industries—including Cambodian banking, fintech, healthcare, and legal services—data loss prevention (DLP) policies strictly prohibit pasting customer records, tax IDs, API payloads, or contract drafts into external cloud tools. Even well-known online JSON formatters or Base64 converters hosted on remote servers can trigger corporate firewall violations or violate GDPR/PCI-DSS confidentiality obligations.\n\nBy processing 100% of logic inside local browser memory, client-side tools act just like native desktop calculators or offline IDE plugins, while still delivering instant cross-platform convenience on any Windows, macOS, Linux, iOS, or Android browser without IT installation tickets. Teams can inspect logs, validate UUIDs, format JSON configs, or verify Khmer legal amounts safely without creating third-party data processors.',
          km: 'ក្នុងវិស័យធនាគារ និងហិរញ្ញវត្ថុ ការបញ្ជូនទិន្នន័យអតិថិជនទៅកាន់ Server ខាងក្រៅត្រូវបានហាមឃាត់យ៉ាងតឹងរ៉ឹង។ ឧបករណ៍ Client-side ដំណើរការដូចកម្មវិធីលើម៉ាស៊ីនផ្ទាល់ ជួយឱ្យបុគ្គលិកធ្វើការបានលឿនដោយគ្មានហានិភ័យបែកធ្លាយទិន្នន័យ។',
        },
      },
    ],
  },
  {
    slug: 'json-data-formatting-and-validation-guide',
    title: {
      en: "Developer's Guide to JSON Formatting, Validation, and Standards",
      km: 'មគ្គុទ្ទេសក៍អ្នកអភិវឌ្ឍន៍អំពីការកំណត់ទម្រង់ និងផ្ទៀងផ្ទាត់កូដ JSON តាមស្ដង់ដារ',
    },
    summary: {
      en: 'A thorough exploration of IETF RFC 8259 JSON specifications, valid data types, common syntax traps (trailing commas, single quotes, BOMs), pretty-printing vs minification, and debugging patterns.',
      km: 'ស្វែងយល់អំពីស្ដង់ដារ RFC 8259 ក្បួនវេយ្យាករណ៍ JSON កំហុសញឹកញាប់ដែលតែងតែកើតឡើង និងវិធីសាស្ត្រដោះស្រាយកូដឱ្យមានរបៀបរៀបរយ។',
    },
    publishedAt: '2026-09-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'developer',
    tags: ['JSON', 'Web Development', 'RFC 8259', 'APIs', 'Data Formats'],
    relatedToolSlugs: ['json-formatter', 'base64-encoder-decoder', 'url-encoder-decoder'],
    sections: [
      {
        id: 'json-standards',
        title: {
          en: '1. Understanding RFC 8259: The Universal Data Interchange Standard',
          km: '១. ស្វែងយល់អំពីស្ដង់ដារអន្តរជាតិ RFC 8259',
        },
        content: {
          en: 'JavaScript Object Notation (JSON), originally popularized by Douglas Crockford and codified as ECMA-404 and IETF RFC 8259, has become the universal data interchange format of the modern web. Despite borrowing its visual notation from JavaScript object literals, JSON is completely language-independent—parsers exist in virtually every language from Python, Go, and Rust to PHP and Java.\n\nRFC 8259 strictly defines only six valid value types:\n1. Strings (always double-quoted UTF-8 text, e.g., `"Phnom Penh"`)\n2. Numbers (decimal integers or floating-point values, never `NaN`, `Infinity`, or hex literals)\n3. Booleans (`true` or `false` in lowercase)\n4. Null (`null` in lowercase)\n5. Objects (unordered collections of string-keyed properties wrapped in `{ }`)\n6. Arrays (ordered lists of any valid JSON values wrapped in `[ ]`).\n\nAll valid JSON documents MUST be UTF-8 encoded in modern network exchange without a Byte Order Mark (BOM).',
          km: 'JSON គឺជាទម្រង់ទិន្នន័យស្តង់ដារអន្តរជាតិ (RFC 8259) ដែលត្រូវប្រើប្រាស់យ៉ាងទូលំទូលាយបំផុតក្នុងការផ្លាស់ប្តូរទិន្នន័យរវាងប្រព័ន្ធផ្សេងៗ ដូចជា REST API, Microservices និងឯកសារកំណត់រចនាសម្ព័ន្ធកម្មវិធី។',
        },
      },
      {
        id: 'common-errors',
        title: {
          en: '2. The Top 6 Syntax Traps That Break Strict JSON Parsers',
          km: '២. កំហុសធំៗ ៦ យ៉ាងដែលតែងតែធ្វើឱ្យ JSON គាំង Error',
        },
        content: {
          en: 'Developers frequently copy JavaScript, Python, or configuration snippets expecting them to parse as JSON, only to hit `SyntaxError: Unexpected token`. Watch out for these six syntax violations:\n\n1. Trailing Commas: Placing a comma after the last item in an object or array (`{"id": 1,}`) is permitted in TypeScript/JS, but strictly illegal in RFC 8259 JSON.\n2. Single Quotes: Using `\'name\': \'Sokha\'` instead of double quotes `"name": "Sokha"` fails every compliant parser.\n3. Unquoted Object Keys: Writing `{status: "ok"}` instead of `{"status": "ok"}` is invalid JSON.\n4. Comments (`//` or `/* ... */`): Standard JSON forbids comments completely. (Tools like VS Code `tsconfig.json` use a superset called JSONC, not standard JSON).\n5. Unescaped Control Characters: Raw newlines or tabs inside string literals break parsing—use `\\n` and `\\t` escape sequences.\n6. Leading Zeroes on Numbers: Numbers like `007` are invalid in JSON; write `7` for numeric IDs or `"007"` as a string.',
          km: 'កំហុសទូទៅរួមមាន៖ មានសញ្ញាក្បៀសនៅចុងក្រោយបង្អស់ (Trailing comma), ប្រើសញ្ញាសម្រង់ទោល (Single quote), ភ្លេចដាក់សញ្ញាសម្រង់លើឈ្មោះ Key, ដាក់ Comment ក្នុង JSON, និងលេខមានសូន្យនាំមុខ។',
        },
      },
      {
        id: 'optimization',
        title: {
          en: '3. Pretty-Printing vs. Minification in API Workflows',
          km: '៣. ភាពខុសគ្នារវាងការរៀបចំកូដឱ្យស្អាត (Format) និងការបង្រួម (Minify)',
        },
        content: {
          en: 'During local debugging, code reviews, and API documentation, pretty-printed JSON with consistent 2-space or 4-space indentation makes deeply nested hierarchies readable at a glance. You can immediately spot mismatched brackets, missing array wrappers, or unexpected `null` fields.\n\nIn production API responses, however, indentation spaces and line breaks add pure overhead:\n• A formatted 50 KB JSON response often shrinks to 30–35 KB when minified (a 30–40% reduction before gzip/Brotli compression).\n• Removing whitespace reduces serialization time, lowers mobile bandwidth consumption on 3G/4G networks, and speeds up `JSON.parse()` execution.\n\nUse pretty-printing when reading or storing human-edited config files, and always serve minified JSON over HTTP endpoints.',
          km: 'ពេលកំពុងសរសេរកូដ ការរៀបចំចន្លោះបន្ទាត់ (Indent 2 ឬ 4 spaces) ជួយឱ្យងាយស្រួលអាន និងត្រួតពិនិត្យ។ ប៉ុន្តែពេលបញ្ជូនទិន្នន័យលើប្រព័ន្ធជាក់ស្តែង ការបង្រួមកូដ (Minify) ជួយកាត់បន្ថយទំហំទិន្នន័យបានពី ៣០% ទៅ ៤០%។',
        },
      },
      {
        id: 'unicode-and-big-numbers',
        title: {
          en: '4. Handling Khmer Unicode & 64-Bit Integers Safely in JSON',
          km: '៤. ការប្រើប្រាស់អក្សរយូនីកូដខ្មែរ និងលេខធំៗក្នុង JSON ប្រកបដោយសុវត្ថិភាព',
        },
        content: {
          en: 'Two subtle production bugs frequently catch backend and frontend engineers off guard:\n\n• Khmer & Multi-Byte UTF-8 Strings: Modern JSON supports literal UTF-8 characters like `"ភ្នំពេញ"` directly without requiring `\\u1797\\u17D2\\u1793...` escapes. Always ensure your HTTP response includes `Content-Type: application/json; charset=utf-8` so Khmer vowel and subscript sequences are never mangled.\n• 64-Bit Integer Precision Loss: JavaScript\'s `Number` type uses IEEE 754 double-precision floats, which can only represent integers accurately up to `Number.MAX_SAFE_INTEGER` (9,007,199,254,740,991). If a backend sends 64-bit database snowflake IDs or micro-currency integers as raw JSON numbers, JavaScript browsers silently round the last few digits! Always serialize large IDs as JSON strings (`"id": "17948813390360777"`).',
          km: 'ត្រូវកំណត់ charset=utf-8 ជានិច្ចដើម្បីកុំឱ្យខូចអក្សរខ្មែរ និងត្រូវប្រើ String សម្រាប់លេខ ID ធំៗ (64-bit) ដើម្បីជៀសវាងការកាត់ខ្ទង់លេខក្នុង JavaScript។',
        },
      },
      {
        id: 'schema-validation-checklist',
        title: {
          en: '5. Production API Checklist: Schema Validation & Safe Error Handling',
          km: '៥. ការផ្ទៀងផ្ទាត់ទម្រង់ Schema និងការគ្រប់គ្រងកំហុស JSON ក្នុងប្រព័ន្ធពិត',
        },
        content: {
          en: 'Formatting and syntax validation only verify that a document is *structurally valid* JSON; they do not guarantee that fields have the right types (`string` vs `number`) or required properties. Before trusting external webhook or user-submitted JSON in backend services, follow this practical checklist:\n\n1. **Validate Against a Schema:** Use libraries like Zod, Ajv (JSON Schema), or Pydantic to enforce strict field types, array bounds, and enum values at API boundaries.\n2. **Guard `JSON.parse()` Calls:** Always wrap `JSON.parse()` inside `try / catch` blocks so malformed client payloads return clean `400 Bad Request` responses rather than crashing Node.js worker processes.\n3. **Enforce Payload Size Limits:** Limit incoming JSON request bodies (e.g., 100 KB–1 MB) to protect servers from denial-of-service memory spikes caused by deeply nested or multi-megabyte JSON payloads.',
          km: 'ក្រៅពីការត្រួតពិនិត្យ Syntax អ្នកគួរប្រើ Zod ឬ JSON Schema ដើម្បីផ្ទៀងផ្ទាត់ប្រភេទទិន្នន័យ ប្រើ try/catch ការពារ JSON.parse() កុំឱ្យគាំង Server និងកំណត់ទំហំ Payload អតិបរមាដើម្បីការពារការវាយប្រហារ DoS។',
        },
      },
    ],
  },
  {
    slug: 'loan-amortization-and-interest-calculation-guide',
    title: {
      en: 'The Complete Guide to Loan Amortization & Interest Calculations',
      km: 'មគ្គុទ្ទេសក៍ពេញលេញអំពីការគណនាកម្ចី និងការរំលស់ប្រាក់ដើម-ការប្រាក់',
    },
    summary: {
      en: 'Master the mathematical foundations behind reducing balance amortization, flat interest rates, worked repayment schedule examples, Cambodian banking regulations, and early-prepayment savings.',
      km: 'ស្វែងយល់លម្អិតអំពីរូបមន្តគណនាកម្ចី ការប្រាក់ថយចុះ ការប្រាក់ថេរ និងច្បាប់កំណត់របស់ធនាគារជាតិនៃកម្ពុជា។',
    },
    publishedAt: '2026-10-13',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'general',
    tags: ['Loan Calculator', 'Amortization', 'Banking', 'Interest Rates', 'Finance', 'Cambodia'],
    relatedToolSlugs: ['loan-calculator', 'percentage-calculator'],
    sections: [
      {
        id: 'amortization-basics',
        title: {
          en: '1. Understanding Loan Amortization: Principal vs. Interest Breakdown',
          km: '១. ស្វែងយល់អំពីការរំលស់ប្រាក់កម្ចី៖ ការបែងចែកប្រាក់ដើម និងការប្រាក់',
        },
        content: {
          en: 'Amortization is the structured schedule of repaying a loan through equal periodic installments over a fixed term. Even though your monthly payment remains constant in a standard fixed-rate loan, the internal split between interest and principal shifts every single month.\n\nIn Month 1, your outstanding principal is at its maximum, so interest consumes the largest share of your payment. With each installment, a portion chips away at the principal balance. Because next month\'s interest is computed on that slightly smaller balance, the interest cost drops while the principal-reduction portion grows—accelerating debt payoff toward the end of the schedule.',
          km: 'ការរំលស់ប្រាក់កម្ចី (Amortization) គឺជាដំណើរការនៃការសងបំណុលតាមដំណាក់កាលទៀងទាត់។ ការទូទាត់នីមួយៗរួមបញ្ចូលទាំងការប្រាក់ និងប្រាក់ដើម ដោយខែដំបូងការប្រាក់ច្រើនជាង ហើយខែក្រោយៗប្រាក់ដើមត្រូវបានកាត់បន្ថយកាន់តែលឿន។',
        },
      },
      {
        id: 'flat-vs-reducing',
        title: {
          en: '2. Reducing Balance vs. Flat Rate: Avoiding Hidden Costs in Cambodia',
          km: '២. ភាពខុសគ្នារវាងការប្រាក់ថយចុះ (Reducing) និងការប្រាក់ថេរ (Flat Rate)',
        },
        content: {
          en: 'Borrowers in Cambodia frequently encounter two radically different interest calculation structures:\n\n1. Reducing Balance Method (Declining Balance): Interest each month is calculated strictly on the remaining unpaid principal. As you repay capital, your interest charge shrinks. This transparent method is mandated by the National Bank of Cambodia (NBC) across licensed commercial banks and MFIs.\n2. Flat Rate Method: Interest is calculated against the initial borrowed principal for the entire loan duration—even in the final month when 95% of the loan is already paid back!\n\nReal Numerical Comparison ($10,000 loan over 24 months at 12% nominal annual rate):\n• Reducing Balance (12% APR): Monthly payment ≈ $470.73 | Total Interest = $1,297.63.\n• Flat Rate (12% "flat" per year): Monthly interest = $100 every month | Monthly payment = $516.67 | Total Interest = $2,400.00 (effective APR ≈ 21.57%!).\n\nAlways ask lenders for the **Effective Interest Rate (EIR / APR)** and a full monthly amortization table before signing.',
          km: 'ការប្រាក់ថយចុះ (Reducing Balance) គិតការប្រាក់តែលើប្រាក់ដើមដែលនៅសល់ប៉ុណ្ណោះ ដែលជាស្តង់ដារតម្រូវដោយធនាគារជាតិនៃកម្ពុជា។ ចំណែកការប្រាក់ថេរ (Flat Rate) គិតការប្រាក់លើប្រាក់ដើមដំបូងរហូតដល់ចប់កិច្ចសន្យា ដែលធ្វើឱ្យការប្រាក់សរុបខ្ពស់ជិតទ្វេដង។',
        },
      },
      {
        id: 'monthly-payment-formula',
        title: {
          en: '3. The Standard Amortization Formula Explained with Worked Numbers',
          km: '៣. រូបមន្តគណនាការទូទាត់ប្រចាំខែជាស្តង់ដារ និងឧទាហរណ៍ជាក់ស្តែង',
        },
        content: {
          en: 'The standard annuity formula used by banks worldwide to calculate fixed monthly payments (PMT) is:\n\n`PMT = P × [r(1 + r)^n] / [(1 + r)^n - 1]`\n\nWhere:\n• `P` = Initial Principal loan amount\n• `r` = Monthly interest rate (`Annual Rate ÷ 12 ÷ 100`)\n• `n` = Total number of monthly installments (`Years × 12`)\n\nWorked Example ($12,000 loan at 9% annual interest for 3 years):\n• `P` = 12,000\n• `r` = 0.09 / 12 = 0.0075 (0.75% per month)\n• `n` = 3 × 12 = 36 months\n• `(1 + 0.0075)^36` ≈ 1.308645\n• `PMT` = 12,000 × (0.0075 × 1.308645) / (0.308645) ≈ **$381.60/month**.\n\nIn Month 1: Interest = 12,000 × 0.0075 = **$90.00**, Principal paid = $381.60 − $90.00 = **$291.60**, leaving $11,708.40 remaining. In Month 2: Interest drops to 11,708.40 × 0.0075 = **$87.81**.',
          km: 'រូបមន្តគណនា PMT = P * [r(1 + r)^n] / [(1 + r)^n - 1] ត្រូវបានប្រើប្រាស់ជាសកលក្នុងវិស័យធនាគារ ដើម្បីគណនាការទូទាត់ប្រចាំខែឱ្យស្មើគ្នា។',
        },
      },
      {
        id: 'prepayment-and-early-payoff',
        title: {
          en: '4. How Extra Principal Payments & Prepayment Fees Affect Total Cost',
          km: '៤. ផលប្រយោជន៍នៃការសងប្រាក់ដើមបន្ថែមមុនកាលកំណត់',
        },
        content: {
          en: 'Because reducing-balance interest compounds against your active remaining principal, making even modest extra principal payments early in a mortgage or business loan produces dramatic compounding savings. Adding just one extra monthly payment per year on a 15-year housing loan can shave nearly 2 years off the schedule and save thousands in interest.\n\nBefore making a lump-sum prepayment in Cambodia, always verify two contract clauses:\n1. Prepayment Penalty Clause: Many local banks charge an early-settlement fee (often 1%–3% of the prepaid amount) during the first 1–3 years.\n2. Principal-Only Application: Confirm with your credit officer that extra deposits reduce principal directly rather than merely counting as advance future installments.',
          km: 'ការសងប្រាក់ដើមបន្ថែមជួយកាត់បន្ថយទំហំបំណុលដែលត្រូវគិតការប្រាក់ ធ្វើឱ្យអ្នករួចបំណុលលឿនជាងមុន។ ប៉ុន្តែសូមពិនិត្យមើលលក្ខខណ្ឌកម្រៃសេវាសងផ្តាច់មុនកាលកំណត់នៅក្នុងកិច្ចសន្យាធនាគារផងដែរ។',
        },
      },
      {
        id: 'borrower-comparison-checklist',
        title: {
          en: '5. Five Questions Every Borrower Should Ask Before Signing a Loan Contract',
          km: '៥. សំណួរ ៥ យ៉ាងដែលអ្នកខ្ចីប្រាក់គួរសួរមុនពេលចុះហត្ថលេខាលើកិច្ចសន្យា',
        },
        content: {
          en: 'Before committing to a mortgage, auto loan, or small-business credit facility in Cambodia, verify these five details in writing rather than comparing advertised monthly rates alone:\n\n1. **Is the quoted rate monthly or annual, and is it reducing balance or flat?** Multiply monthly rates by 12 to compare accurately (e.g., 1.2%/month = 14.4%/year).\n2. **What is the total processing, appraisal, and admin fee?** Upfront origination fees (1%–2%) raise your true borrowing cost significantly on short 1-year loans.\n3. **What is the total currency risk?** If you earn in Cambodian Riel (KHR) or Thai Baht, borrowing in USD introduces exchange-rate exposure.\n4. **Are credit life or property insurance premiums bundled into monthly installments?** Factor mandatory insurance into your monthly cash-flow budget.\n5. **What happens during a late payment?** Clarify grace periods and penalty interest calculation rules so temporary delays do not snowball unexpectedly.',
          km: 'មុននឹងចុះហត្ថលេខាខ្ចីប្រាក់ គួរសួរបញ្ជាក់អំពីប្រភេទការប្រាក់ (ប្រចាំខែ ឬប្រចាំឆ្នាំ ថយចុះ ឬថេរ) ថ្លៃសេវារដ្ឋបាល ហានិភ័យអត្រាប្តូរប្រាក់ ធានារ៉ាប់រង និងកម្រៃពិន័យពេលយឺតយ៉ាវ។',
        },
      },
    ],
  },
  {
    slug: 'digital-color-spaces-hex-rgb-hsl-guide',
    title: {
      en: "A Developer's Comprehensive Guide to Digital Color Models: HEX, RGB, HSL & OKLCH",
      km: 'មគ្គុទ្ទេសក៍អ្នកអភិវឌ្ឍន៍អំពីប្រព័ន្ធកូដពណ៌ឌីជីថល៖ HEX, RGB, HSL និង OKLCH',
    },
    summary: {
      en: 'Learn how modern displays render light through sRGB gamuts, convert 24-bit hexadecimal values, work with HSL and perceptual OKLCH color spaces, and enforce WCAG 2.2 contrast ratios.',
      km: 'ស្វែងយល់អំពីទ្រឹស្ដីពណ៌ឌីជីថល កូដ HEX 24-bit ប្រព័ន្ធ HSL និងស្តង់ដារភាពងាយស្រួលមើល WCAG សម្រាប់គេហទំព័រ។',
    },
    publishedAt: '2026-10-13',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'developer',
    tags: ['Color Theory', 'HEX', 'RGB', 'HSL', 'OKLCH', 'CSS', 'Web Development'],
    relatedToolSlugs: ['color-converter', 'json-formatter'],
    sections: [
      {
        id: 'additive-color-theory',
        title: {
          en: '1. Additive Color Theory: How RGB Pixels Form 16.7 Million Colors',
          km: '១. ទ្រឹស្ដីពន្លឺបូក (Additive Color)៖ របៀបដែលអេក្រង់បង្ហាញពណ៌',
        },
        content: {
          en: 'Unlike physical ink and paint—which rely on subtractive color absorption (CMYK: Cyan, Magenta, Yellow, Key/Black)—electronic displays emit light directly using the additive RGB model. Each pixel on an LCD, IPS, or OLED panel contains three microscopic subpixels emitting Red, Green, and Blue wavelengths.\n\nWhen all three subpixels are turned off `(0, 0, 0)`, the pixel appears black. When all three emit at maximum intensity `(255, 255, 255)` in 8-bit color depth, human vision merges the wavelengths into pure white. With 256 discrete intensity levels per channel (`2^8 = 256`), a standard 24-bit TrueColor display can address `256 × 256 × 256 = 16,777,216` unique colors inside the sRGB gamut. Modern wide-gamut OLED screens increasingly support Display P3, offering ~25% more vibrant reds and greens.',
          km: 'អេក្រង់កុំព្យូទ័រ និងទូរស័ព្ទប្រើប្រាស់ប្រព័ន្ធពន្លឺបូក RGB (ក្រហម បៃតង ខៀវ) ដោយកម្រិតនីមួយៗមានពី ០ ដល់ ២៥៥ បង្កើតបានជា ១៦.៧ លានពណ៌ផ្សេងគ្នា។',
        },
      },
      {
        id: 'hex-arithmetic',
        title: {
          en: '2. Decoding Hexadecimal Notation: Math, Shorthand & Alpha Channels',
          km: '២. របៀបគណនាកូដពណ៌ Hexadecimal (HEX) និង Alpha Channel',
        },
        content: {
          en: 'Hexadecimal color codes (`#RRGGBB`) are compact base-16 encodings of the three 8-bit RGB integers:\n\n• Hex digits run `0–9` then `A (10)` through `F (15)`.\n• To convert any two-digit hex pair `XY` to decimal (0–255), compute `(X × 16) + Y`.\n\nWorked Example (`#4F46E5`, KhmerTools Indigo):\n• Red `4F` = `(4 × 16) + 15` = **79**\n• Green `46` = `(4 × 16) + 6` = **70**\n• Blue `E5` = `(14 × 16) + 5` = **229**\nResult: `rgb(79, 70, 229)`.\n\nShorthand & Alpha Formats:\n• 3-digit shorthand (`#F80`) expands by duplicating each digit (`#FF8800`).\n• 8-digit hex (`#RRGGBBAA`) appends an opacity byte: `00` = 0% transparent, `80` ≈ 50% translucent, `FF` = 100% opaque.',
          km: 'កូដពណ៌ HEX (#RRGGBB) គឺជាទម្រង់គោល ១៦ ដែលតំណាងឱ្យកម្រិតពណ៌ក្រហម បៃតង និងខៀវ។ កូដ ៨ ខ្ទង់ (#RRGGBBAA) បន្ថែមនូវកម្រិតថ្លា (Opacity)។',
        },
      },
      {
        id: 'hsl-intuitive-space',
        title: {
          en: '3. Why HSL & Perceptual OKLCH Outperform RGB for UI Systems',
          km: '៣. អត្ថប្រយោជន៍នៃប្រព័ន្ធពណ៌ HSL និង OKLCH ក្នុងការរចនា UI',
        },
        content: {
          en: 'While RGB and HEX mirror display hardware, they are difficult for humans to adjust systematically. HSL (Hue, Saturation, Lightness) rearranges the RGB cube into an intuitive cylindrical space:\n\n• Hue (`0°–360°`): Angular position around the color wheel (0° Red, 120° Green, 240° Blue).\n• Saturation (`0%–100%`): Color purity from neutral gray to full vibrancy.\n• Lightness (`0%–100%`): Illumination from black (0%) to white (100%), with pure pigment at 50%.\n\nHowever, HSL has a well-known flaw: yellow at 50% lightness looks dramatically brighter to human eyes than blue at 50% lightness. Modern CSS Color Level 4 introduces **OKLCH (`oklch(L C H)`)**, a perceptually uniform color space where holding `L` (Lightness) constant guarantees visually consistent brightness across all hues—making automated design tokens and accessible color scales effortless.',
          km: 'HSL ជួយឱ្យអ្នករចនាគេហទំព័រងាយស្រួលកំណត់ពណ៌ ស្រមោល និងពន្លឺបានរហ័ស។ ចំណែក OKLCH ជំនាន់ថ្មីជួយឱ្យពន្លឺពណ៌មើលទៅស្មើភ្នែកគ្នាគ្រប់ពណ៌ទាំងអស់។',
        },
      },
      {
        id: 'wcag-accessibility',
        title: {
          en: '4. Contrast Ratios, Print CMYK & WCAG 2.2 AA/AAA Guidelines',
          km: '៤. ស្តង់ដារកម្រិតពណ៌ច្បាស់ WCAG និងការបម្លែងទៅ CMYK សម្រាប់បោះពុម្ព',
        },
        content: {
          en: 'Before shipping a web palette, always verify text legibility under W3C WCAG 2.2 rules:\n\n• **Level AA (Standard Target):** At least **4.5:1** contrast for normal body text and **3.0:1** for large text (≥18pt or ≥14pt bold) and UI borders/icons.\n• **Level AAA (Enhanced Target):** At least **7.0:1** for normal text and **4.5:1** for large text.\n\nIf you are exporting branding assets for physical printing (brochures, banners, or business cards), remember that vibrant neon RGB blues and greens cannot be reproduced accurately with CMYK ink on paper. Convert and soft-proof your brand palette using our Color Converter\'s CMYK preview before sending files to print.',
          km: 'ស្តង់ដារ WCAG តម្រូវឱ្យអក្សរ និងផ្ទៃខាងក្រោយមានកម្រិត Contrast យ៉ាងតិច 4.5:1 ហើយប្រសិនបើត្រូវបោះពុម្ពលើក្រដាស គួរពិនិត្យតម្លៃ CMYK ជាមុនផងដែរ។',
        },
      },
      {
        id: 'css-design-token-workflow',
        title: {
          en: '5. Practical Workflow for Building Scalable CSS Color Systems',
          km: '៥. របៀបរៀបចំប្រព័ន្ធពណ៌ CSS Design Tokens ឱ្យមានរបៀបរៀបរយ',
        },
        content: {
          en: 'Rather than scattering dozens of arbitrary hex codes (`#3b82f6`, `#2563eb`, `#1d4ed8`) throughout your CSS or React components, structure colors into two semantic layers:\n\n1. **Primitive Palette Tokens:** Define raw shades (`--color-indigo-50` through `--color-indigo-950`) generated cleanly by stepping Lightness in HSL or OKLCH while keeping Hue anchored.\n2. **Semantic Role Tokens:** Map UI roles like `--bg-surface`, `--text-primary`, `--border-subtle`, and `--accent-brand` to your primitive palette. When users toggle Dark Mode, you simply swap the semantic mappings in one `:root.dark` selector without touching a single component class!\n\nAlways pair semantic tokens with automated contrast verification in our Color Converter so primary buttons, links, muted captions, and error alerts remain sharp across both light and dark surfaces.',
          km: 'គួររៀបចំកូដពណ៌ជា CSS Variables ២ ជាន់៖ Primitive Tokens (ស្រមោលពណ៌ 50-950) និង Semantic Tokens (សម្រាប់ផ្ទៃ អក្សរ និងប៊ូតុង) ដើម្បីងាយស្រួលប្តូរ Light/Dark Mode នៅកន្លែងតែមួយ។',
        },
      },
    ],
  },
  {
    slug: 'qr-code-technology-and-emv-standards-guide',
    title: {
      en: 'Deep Dive into QR Code Technology, Reed-Solomon Error Correction & KHQR Standards',
      km: 'ស្វែងយល់ស៊ីជម្រៅអំពីបច្ចេកវិទ្យា QR Code ក្បួនកែតម្រូវកំហុស Reed-Solomon និងស្ដង់ដារ KHQR',
    },
    summary: {
      en: 'Understand the 2D matrix geometry of QR barcodes, Reed-Solomon error correction levels (L/M/Q/H), bit-packing encoding modes, quiet-zone printing rules, and EMVCo/KHQR payment architecture.',
      km: 'ស្វែងយល់អំពីរចនាសម្ព័ន្ធ QR Code ក្បួនកែសម្រួលទិន្នន័យពេលខូចខាត (Error Correction) និងស្ដង់ដារទូទាត់ប្រាក់ជាតិ KHQR របស់ធនាគារជាតិនៃកម្ពុជា។',
    },
    publishedAt: '2026-10-13',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'developer',
    tags: ['QR Code', 'Reed-Solomon', 'KHQR', 'EMVCo', 'Digital Payments', 'Cambodia', 'Data Encoding'],
    relatedToolSlugs: ['qr-code-generator', 'url-encoder-decoder', 'base64-encoder-decoder'],
    sections: [
      {
        id: 'matrix-architecture',
        title: {
          en: '1. Anatomy of a QR Code: Finder Patterns, Timing Patterns & Quiet Zones',
          km: '១. កាយវិភាគនៃ QR Code៖ ចំណុចសម្គាល់ទិសដៅ និងក្រឡាទិន្នន័យ',
        },
        content: {
          en: 'Invented in 1994 by Masahiro Hara and his team at Denso Wave to track automotive components at high factory speeds, the Quick Response (QR) code is a 2-dimensional optical matrix capable of holding over 100 times more information than a traditional 1D UPC barcode. Every QR symbol (from Version 1 at 21×21 modules up to Version 40 at 177×177 modules) comprises distinct structural zones:\n\n1. Position Detection Patterns (Finder Patterns): The three concentric square targets in the top-left, top-right, and bottom-left corners allow smartphone cameras to establish instant 360° orientation, scale, and perspective skew.\n2. Separators & Timing Patterns: White 1-module borders isolate the finder squares, while alternating black-and-white lines allow scanners to count exact row and column coordinates.\n3. Alignment Patterns: Smaller internal squares present in Version 2+ codes to compensate for curved packaging, folded paper, or angled camera lenses.\n4. Format & Version Regions: Store the active error correction level and data mask pattern (chosen automatically among 8 XOR masks to avoid large blank patches that confuse cameras).\n5. The Quiet Zone: An empty 4-module margin surrounding the entire code—without a clear quiet zone, scanners cannot separate the matrix from surrounding packaging graphics.',
          km: 'QR Code ត្រូវបានបង្កើតឡើងក្នុងឆ្នាំ ១៩៩៤ ដោយក្រុមហ៊ុន Denso Wave។ វាមានចំណុចសម្គាល់ធំៗ ៣ នៅជ្រុងដើម្បីកំណត់ទិសដៅស្កេនបាន ៣៦០ ដឺក្រេយ៉ាងរហ័ស និងត្រូវការគែមទំនេរជុំវិញ (Quiet Zone) យ៉ាងតិច ៤ ក្រឡា។',
        },
      },
      {
        id: 'reed-solomon-math',
        title: {
          en: '2. Fault-Tolerant Error Correction: The Reed-Solomon Polynomial Algorithm',
          km: '២. ក្បួនដោះស្រាយ Reed-Solomon៖ សមត្ថភាពស្កេនបានទោះបី QR Code ដាច់រហែក',
        },
        content: {
          en: 'One of the defining engineering achievements of QR codes is reliable scanning even when up to 30% of the graphic is scratched, stained, or obscured by a center brand logo. This resilience is powered by Reed-Solomon cyclic error correction operating over Galois Fields `GF(2^8)`:\n\n• **Level L (Low — ~7% recovery):** Produces the least dense matrix; ideal for ultra-clean digital screens or tiny hardware labels with very short URLs.\n• **Level M (Medium — ~15% recovery):** The everyday default for websites, Wi-Fi cards, and business vCards, balancing compactness with real-world durability.\n• **Level Q (Quartile — ~25% recovery):** Recommended for outdoor stickers, packaging, and industrial tags exposed to wear.\n• **Level H (High — ~30% recovery):** Mandatory whenever you embed a company logo or icon in the center of the QR matrix, because the logo physically covers central data codewords.\n\nHigher error correction adds redundancy codewords, which increases grid density (more tiny squares). Whenever printing physically, always verify the smallest square module remains crisp at viewing distance.',
          km: 'បច្ចេកវិទ្យា Reed-Solomon អនុញ្ញាតឱ្យ QR Code អាចស្កេនបាន ទោះបីខូចខាតរហូតដល់ ៣០% (កម្រិត Level H)។ នេះជាមូលហេតុដែលយើងអាចដាក់ Logo នៅចំកណ្តាលបានដោយមិនប៉ះពាល់ដល់ការស្កេន។',
        },
      },
      {
        id: 'encoding-modes',
        title: {
          en: '3. Data Optimization: Numeric, Alphanumeric, Byte, and Kanji Modes',
          km: '៣. របៀបបម្លែងទិន្នន័យ (Encoding Modes) ដើម្បីសន្សំទំហំក្រឡា',
        },
        content: {
          en: 'To keep symbols compact and fast-scanning, QR encoders inspect input payloads and pick the highest-density bit-packing mode:\n\n• **Numeric Mode (`0–9`):** Packs 3 decimal digits into 10 bits (~3.33 bits per digit), holding up to 7,089 digits in a Version 40-L symbol.\n• **Alphanumeric Mode (45 characters):** Encodes `0–9`, uppercase `A–Z`, space, and `$ % * + - . / :` by packing 2 characters into 11 bits (~5.5 bits per character). Notice why uppercase URLs or short codes scan cleaner!\n• **Byte Mode (8-bit UTF-8):** Stores arbitrary binary data, lowercase URLs, Wi-Fi configurations, vCards, and Khmer Unicode strings (`UTF-8`) at 8 bits per byte (up to 2,953 bytes).\n• **Kanji Mode:** Efficiently compresses Shift JIS double-byte characters into 13 bits.\n\nPractical Tip: Keep URLs short and avoid unnecessarily long tracking query parameters (`?utm_source=...`). Shorter URLs yield larger, blockier modules that smartphones focus on twice as fast in dim restaurant lighting.',
          km: 'ក្បួន Encoding ជ្រើសរើសទម្រង់ដែលសន្សំសំចៃបំផុត (Numeric, Alphanumeric, Byte) ដើម្បីឱ្យក្រឡា QR Code មានទំហំធំល្មម ងាយស្រួលស្កេនពីចម្ងាយ។ តំណភ្ជាប់ខ្លីៗជួយឱ្យ QR Code ស្រឡះ និងស្កេនបានលឿន។',
        },
      },
      {
        id: 'emvco-khqr-integration',
        title: {
          en: '4. Standardized Financial Payloads & Print Export Best Practices',
          km: '៤. ស្ដង់ដារទូទាត់ប្រាក់ EMVCo/KHQR និងគន្លឹះបោះពុម្ពឱ្យស្កេនជាប់ល្អ',
        },
        content: {
          en: 'In Cambodia, the National Bank of Cambodia standardized QR retail payments under **KHQR** on the Bakong interbank network, built directly on international EMVCo Tag-Length-Value (TLV) specifications and protected by a 16-bit CRC-16 checksum (Tag `63`) so corrupted scans never misroute funds.\n\nWhen designing QR codes for flyers, storefronts, or Wi-Fi cards:\n1. **Maintain High Foreground Contrast:** Always use a dark foreground (`#0F172A` or `#000000`) over a solid light background (`#FFFFFF`). Inverted light-on-dark QR codes fail on many older camera scanners.\n2. **Export SVG for Print, High-Res PNG for Digital:** Raster screenshots blur when scaled onto banners. Always export **SVG vectors** for graphic designers or **1024px–2048px PNG** for crisp social/web sharing.\n3. **Test on Multiple Devices:** Before printing 1,000 menus, test your generated QR code with both iOS Camera, Android Google Lens, and a local banking app at realistic reading distance.',
          km: 'ប្រព័ន្ធ KHQR របស់កម្ពុជា គោរពតាមស្តង់ដារ EMVCo និងមានកូដ CRC-16។ ពេលបោះពុម្ព គួរប្រើពណ៌ក្រមៅលើផ្ទៃស និងនាំចេញជា SVG ឬ PNG កម្រិតច្បាស់ ព្រមទាំងតេស្តស្កេនលើទូរស័ព្ទ iOS និង Android ជាមុនសិន។',
        },
      },
      {
        id: 'qr-security-and-phishing-defense',
        title: {
          en: '5. QR Code Security: Guarding Against Quishing & Tampered Stickers',
          km: '៥. សុវត្ថិភាពពេលស្កេន QR Code និងការការពារការបន្លំស្ទីកឃ័រ',
        },
        content: {
          en: 'Because humans cannot visually read the URL inside a 2D QR pattern before scanning it, attackers sometimes paste fraudulent QR stickers over restaurant menus, parking meters, or payment stands (an attack called "quishing" — QR phishing).\n\nProtect both your business and customers with three safeguards:\n1. **Show Domain Previews:** Before tapping an external link from a scanned QR code, inspect the exact hostname displayed by your phone camera (`khmer-tool.sbs` vs lookalike typosquat domains).\n2. **Protect Physical Payment Displays:** Print KHQR placards behind clear tamper-evident acrylic frames or display Dynamic KHQR directly on customer-facing POS screens.\n3. **Prefer Clean Direct Links:** Avoid unnecessary third-party URL shorteners on permanent print materials, because shortlinks hide the true destination and stop working if the shortener service shuts down.',
          km: 'ដើម្បីការពារការបោកប្រាស់តាមរយៈ QR Code ក្លែងក្លាយ គួរត្រួតពិនិត្យឈ្មោះ Domain មុននឹងចុចបើក ប្រើស៊ុមអាគ្រីលីកការពារស្ទីកឃ័រទូទាត់នៅហាង និងជៀសវាងប្រើតំណភ្ជាប់ខ្លីៗដែលបិទបាំងប្រភពដើម។',
        },
      },
    ],
  },
  {
    slug: 'khqr-and-bakong-payment-qr-specification-guide',
    title: {
      en: 'Complete Technical Guide to KHQR & Bakong Payment QR Standards',
      km: 'មគ្គុទ្ទេសក៍បច្ចេកទេសពេញលេញអំពីស្ដង់ដារ KHQR និងប្រព័ន្ធទូទាត់បាគង',
    },
    summary: {
      en: 'An in-depth engineering breakdown of the National Bank of Cambodia KHQR format, EMVCo TLV payload structures, worked payload decoding, CRC-16/CCITT-FALSE checksums, and merchant integration.',
      km: 'ស្វែងយល់លម្អិតអំពីរចនាសម្ព័ន្ធបច្ចេកទេស KHQR របស់ធនាគារជាតិនៃកម្ពុជា រចនាសម្ព័ន្ធ EMVCo TLV ក្បួនគណនា CRC-16 និងការអនុវត្តល្អបំផុតសម្រាប់អាជីវកម្ម។',
    },
    publishedAt: '2026-11-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'khmer',
    tags: ['KHQR', 'Bakong', 'NBC', 'Fintech', 'EMVCo', 'QR Code', 'Cambodia'],
    relatedToolSlugs: ['qr-code-generator', 'khmer-number-converter'],
    sections: [
      {
        id: 'khqr-overview',
        title: {
          en: '1. What is KHQR and the Bakong Interbank Settlement System?',
          km: '១. អ្វីទៅជា KHQR និងប្រព័ន្ធទូទាត់អន្តរធនាគារបាគង?',
        },
        content: {
          en: 'KHQR is the unified national QR code standard launched by the National Bank of Cambodia (NBC) to eliminate fragmented merchant payment stands across Cambodian commercial banks, microfinance institutions (MFIs), and e-wallets. Operating over the Bakong interbank settlement backbone, KHQR allows a merchant to display a single standardized QR placard that works seamlessly across participating institutions—whether a customer pays from ABA Mobile, ACLEDA ToanChet, Wing Bank, Canadia, Sathapana, Prince Bank, or Bakong Wallet.\n\nSettlement executes in near real-time in either **Cambodian Riel (KHR)** or **US Dollars (USD)**, dramatically lowering cash-handling friction for street vendors, cafes, supermarkets, and online marketplaces alike. Cross-border linkages (such as Thailand\'s PromptPay, Laos\'s LAPNet, and Vietnam\'s VietQR) build directly on the same EMVCo foundations.',
          km: 'KHQR គឺជាស្ដង់ដារកូដ QR រួមដែលបង្កើតឡើងដោយធនាគារជាតិនៃកម្ពុជា ដើម្បីបង្រួបបង្រួមការទូទាត់ប្រាក់នៅកម្ពុជា។ ដំណើរការលើប្រព័ន្ធបាគង KHQR អនុញ្ញាតឱ្យអតិថិជនស្កេនទូទាត់ឆ្លងធនាគារបានយ៉ាងងាយស្រួលជាប្រាក់រៀល ឬដុល្លារ។',
        },
      },
      {
        id: 'tlv-data-structure',
        title: {
          en: '2. Tag-Length-Value (TLV) Architecture & Worked Payload Breakdown',
          km: '២. រចនាសម្ព័ន្ធទិន្នន័យ Tag-Length-Value (TLV) តាមស្ដង់ដារ EMVCo',
        },
        content: {
          en: 'Every KHQR string is plain ASCII text formatted according to the EMVCo Merchant-Presented QR Code Specification using contiguous **Tag-Length-Value (TLV)** records:\n\n• **Tag (2 digits):** Field identifier (`00` through `99`).\n• **Length (2 digits):** Exact decimal character length of the value (`01` through `99`).\n• **Value (N characters):** The payload string (which itself may contain nested TLV sub-tags, such as Tag `29` or `30`).\n\nEssential KHQR Tags in Practice:\n• `000201` → Tag `00` (Payload Format Indicator), length `02`, value `"01"`.\n• `010211` or `010212` → Tag `01` (Initiation Method): `"11"` for reusable **Static QR**, `"12"` for single-use **Dynamic QR**.\n• `29` / `30` → Merchant Account Information: Nested sub-tags (`00` Global Unique Identifier such as Bakong Account ID, `01` Merchant ID, `02` Acquiring Bank).\n• `52045999` → Tag `52` (Merchant Category Code, ISO 18245).\n• `5303116` or `5303840` → Tag `53` (ISO 4217 Currency Code): **`116`** = Cambodian Riel (KHR), **`840`** = US Dollar (USD).\n• `54` → Transaction Amount (e.g., `540515000` for 15,000 KHR or `540512.50` for $12.50 USD).\n• `5802KH` → Tag `58` (Country Code `"KH"`).\n• `59` & `60` → Merchant Name & City (e.g., `"Phnom Penh"`).\n• `6304XXXX` → Tag `63` (CRC-16 Checksum, always placed last).',
          km: 'ទិន្នន័យ KHQR ប្រើទម្រង់ Tag-Length-Value (TLV) ដែលមានស្លាកលេខ ២ ខ្ទង់ ប្រវែងទិន្នន័យ ២ ខ្ទង់ និងតម្លៃទិន្នន័យ។ ឧទាហរណ៍ Tag 53 កំណត់រូបិយប័ណ្ណ (116 សម្រាប់រៀល 840 សម្រាប់ដុល្លារ) Tag 58 កំណត់ប្រទេស (KH) និង Tag 63 ផ្ទុកកូដឆែកកំហុស CRC-16។',
        },
      },
      {
        id: 'crc16-checksum-validation',
        title: {
          en: '3. Mathematical Integrity: CRC-16/CCITT-FALSE Checksum Verification',
          km: '៣. សុវត្ថិភាពទិន្នន័យ៖ ក្បួនគណនាឆែកកំហុស CRC-16/CCITT-FALSE',
        },
        content: {
          en: 'Financial QR codes demand absolute integrity—a misread digit could send money to the wrong account or alter a decimal point. To protect against optical glare, smudged stickers, or truncated data, every KHQR string MUST end with Tag `63`:\n\n`...6304[4-HEX-CHARS]` (for example, `6304A1B2`).\n\nHow Developers Compute Tag 63:\n1. Concatenate all TLV tags in sequence and append `"6304"` (the Tag ID and Length, without the checksum yet).\n2. Run the **CRC-16/CCITT-FALSE** algorithm over the UTF-8 bytes using:\n   • Polynomial: `0x1021`\n   • Initial CRC value: `0xFFFF`\n   • No input reflection, no output reflection, final XOR `0x0000`.\n3. Format the resulting 16-bit integer as 4 **uppercase hexadecimal** characters (zero-padded on the left if needed) and append it after `"6304"`.\n\nIf a merchant alters even one letter of their shop name or price without recomputing Tag `63`, every Cambodian banking app immediately rejects the QR as invalid.',
          km: 'ដើម្បីធានាថាកូដ QR មិនត្រូវកែប្រែដោយចេតនា ឬស្កេនខុស រាល់ KHQR ទាំងអស់ត្រូវបានការពារដោយកូដ CRC-16/CCITT-FALSE (Polynomial 0x1021, Initial 0xFFFF) នៅចុងបញ្ចប់។ បើទោះជាខុសតួអក្សរតែមួយ ក៏កម្មវិធីធនាគារនឹងបដិសេធភ្លាមៗ។',
        },
      },
      {
        id: 'static-vs-dynamic-best-practices',
        title: {
          en: '4. Static vs Dynamic KHQR: Engineering & Merchant Best Practices',
          km: '៤. ភាពខុសគ្នារវាង Static QR និង Dynamic QR សម្រាប់អាជីវកម្ម',
        },
        content: {
          en: 'When integrating or deploying KHQR in Cambodian retail and e-commerce, choosing between Static and Dynamic modes directly impacts checkout accuracy and reconciliation:\n\n• **Static KHQR (`Tag 01 = 11`):** Printed on acrylic counter stands or laminated cards. It omits Tag `54` (amount), requiring shoppers to type the price manually and show the confirmation slip to the cashier. Ideal for small cafes, street food stalls, and ride-hailing drivers.\n• **Dynamic KHQR (`Tag 01 = 12`):** Generated programmatically per invoice by POS software or web checkouts. It embeds Tag `54` (exact total) and Tag `62` (Bill/Reference Number), often paired with a short expiration window and server webhook confirmation. Customers simply scan and tap Pay—eliminating underpayment fraud, decimal typos (such as paying 15,000៛ instead of 150,000៛), and manual receipt checking.\n\nPro Tip for Web Checkouts: Always render dynamic KHQR payloads cleanly with **Error Correction Level M or Q**, keep the KHQR center badge within ~18% of image width if branding is applied, and verify KHR amounts contain zero decimal fractions.',
          km: 'Static QR (Tag 01=11) គឺជាស្លាកបិទនៅបញ្ជរ ដែលអតិថិជនត្រូវវាយប្រាក់ដោយខ្លួនឯង។ ចំណែក Dynamic QR (Tag 01=12) បង្កើតតាមវិក្កយបត្រនីមួយៗដោយមានចំនួនទឹកប្រាក់ និងលេខសម្គាល់វិក្កយបត្រស្រាប់ ជួយការពារការបង់ខ្វះ ឬការក្លែងបន្លំវិក្កយបត្រ។',
        },
      },
      {
        id: 'khqr-troubleshooting-guide',
        title: {
          en: '5. Common KHQR Integration Errors & Developer Troubleshooting',
          km: '៥. កំហុសញឹកញាប់ក្នុងការបង្កើត KHQR និងវិធីដោះស្រាយសម្រាប់អ្នកសរសេរកូដ',
        },
        content: {
          en: 'When integrating KHQR generation into Cambodian e-commerce checkouts or accounting apps, developers most commonly run into four subtle rejection errors from banking apps:\n\n1. **Wrong Length Prefix on UTF-8 vs ASCII Strings:** EMVCo TLV lengths count UTF-8 characters/bytes strictly. Mixing Khmer script inside Tag `59` (Merchant Name) or Tag `60` (City) without careful byte-length calculation causes parser failures—stick to clean ASCII characters for merchant name and city.\n2. **Decimal Amounts on KHR (`5303116`):** Cambodian Riel payments in KHQR expect whole integers (`50000`, never `50000.00`), whereas USD (`5303840`) accepts up to 2 decimal places (`12.50`).\n3. **Lowercase CRC Hex Characters:** Some strict banking validators reject lowercase `6304abcd` and require uppercase `6304ABCD`.\n4. **Missing Tag `58` or Exceeding Field Limits:** Tag `59` (Merchant Name) is capped at 25 characters and Tag `60` (Merchant City) at 15 characters; truncating cleanly avoids silent scan failures.',
          km: 'កំហុសញឹកញាប់ពេលបង្កើត KHQR រួមមាន ការគណនាប្រវែង TLV ខុសដោយសារអក្សរយូនីកូដ ការដាក់លេខទសភាគលើប្រាក់រៀល (KHR ត្រូវជាលេខគត់) ការប្រើអក្សរតូចក្នុងកូដ CRC-16 និងការដាក់ឈ្មោះហាងលើសពី ២៥ តួអក្សរ។',
        },
      },
    ],
  },
  {
    slug: 'web-accessibility-wcag-contrast-color-guide',
    title: {
      en: 'Web Accessibility & WCAG 2.1 Color Contrast Guide for Designers',
      km: 'មគ្គុទ្ទេសក៍ភាពងាយស្រួលលើគេហទំព័រ (WCAG 2.1) និងកម្រិតកុងត្រាសពណ៌',
    },
    summary: {
      en: 'A comprehensive engineering guide on Web Content Accessibility Guidelines (WCAG 2.1/2.2), relative luminance math, AA vs AAA contrast ratios with real color examples, and dark/light UI palette design.',
      km: 'ស្វែងយល់ស៊ីជម្រៅអំពីស្តង់ដារភាពងាយស្រួល WCAG 2.1 ក្បួនគណនាកម្រិតកុងត្រាសពន្លឺរវាងអក្សរ និងផ្ទៃខាងក្រោយ និងការរចនាពណ៌ប្រកបដោយបរិយាបន្ន។',
    },
    publishedAt: '2026-11-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'developer',
    tags: ['WCAG', 'Accessibility', 'Color Contrast', 'UX Design', 'CSS', 'Frontend'],
    relatedToolSlugs: ['color-converter'],
    sections: [
      {
        id: 'why-accessibility-matters',
        title: {
          en: '1. Why Color Contrast Accessibility Matters for Every Digital Product',
          km: '១. ហេតុអ្វីបានជាកម្រិតកុងត្រាសពណ៌សំខាន់សម្រាប់ផលិតផលឌីជីថល?',
        },
        content: {
          en: 'According to World Health Organization estimates, over 2.2 billion people globally experience near or distance vision impairment—including low visual acuity, reduced contrast sensitivity with age, and inherited color vision deficiency (such as red-green deuteranopia/protanopia affecting roughly 1 in 12 men). Beyond permanent impairments, every mobile user faces situational contrast loss daily: reading an app outdoors under bright Cambodian midday sunlight, glancing at a dimmed screen to save battery, or using an uncalibrated office monitor.\n\nDesigning with verified contrast ratios makes interfaces faster and more comfortable for **all** users, reduces bounce rates on mobile devices, and satisfies international legal standards such as the European Accessibility Act (EAA), US ADA/Section 508, and W3C Web Content Accessibility Guidelines (WCAG).',
          km: 'មនុស្សជាង ២.២ ពាន់លាននាក់លើពិភពលោកមានបញ្ហាគំហើញ ហើយអ្នកប្រើប្រាស់ទូទៅក៏ជួបការលំបាកក្នុងការមើលអេក្រង់ទូរស័ព្ទពេលថ្ងៃក្តៅផងដែរ។ ការធានាកម្រិតកុងត្រាសពណ៌ជួយឱ្យអក្សរងាយស្រួលអានសម្រាប់មនុស្សគ្រប់គ្នា។',
        },
      },
      {
        id: 'wcag-conformance-levels',
        title: {
          en: '2. Understanding WCAG 2.1 Conformance Levels: AA vs AAA (With Concrete Pairs)',
          km: '២. ការយល់ដឹងអំពីកម្រិតស្តង់ដារ WCAG 2.1៖ AA និង AAA',
        },
        content: {
          en: 'WCAG measures visual contrast on a scale from `1:1` (invisible, identical colors) up to `21:1` (pure black `#000000` on pure white `#FFFFFF`):\n\n• **Level AA (Minimum Production Standard):**\n  - Normal body text (`< 18pt` / `24px` regular, or `< 14pt` / `18.67px` bold): **Minimum 4.5:1**.\n  - Large headings (`≥ 18pt` regular or `≥ 14pt` bold): **Minimum 3.0:1**.\n  - Non-text UI components (input borders, toggle switches, focus outlines, chart lines): **Minimum 3.0:1**.\n\n• **Level AAA (Enhanced Readability Standard):**\n  - Normal body text: **Minimum 7.0:1**.\n  - Large text: **Minimum 4.5:1**.\n\nReal Examples:\n• `#94A3B8` (light slate gray) on `#FFFFFF` = **2.56:1 → FAILS AA** for text! Avoid for readable body copy.\n• `#475569` (slate-600) on `#FFFFFF` = **7.57:1 → PASSES AA & AAA**.\n• `#4F46E5` (indigo-600) with `#FFFFFF` text = **6.29:1 → PASSES AA** (and AAA for large text).',
          km: 'ស្តង់ដារ W3C កំណត់កម្រិតកុងត្រាសអប្បបរមា៖ កម្រិត AA ទាមទារកម្រិត 4.5:1 សម្រាប់អក្សរទូទៅ និង 3.0:1 សម្រាប់អក្សរធំ ឬស៊ុម UI។ ចំណែកកម្រិត AAA ទាមទារកម្រិតខ្ពស់រហូតដល់ 7.0:1 សម្រាប់អក្សរទូទៅ។',
        },
      },
      {
        id: 'relative-luminance-formula',
        title: {
          en: '3. The Mathematical Formula Behind Relative Luminance',
          km: '៣. រូបមន្តគណិតវិទ្យាគណនាកម្រិតពន្លឺ (Relative Luminance)',
        },
        content: {
          en: 'Relative luminance (`L`) quantifies perceived brightness on a normalized scale from `0` (pure black) to `1` (pure white). Because human retinal cone cells are far more sensitive to green light than red or blue, luminance cannot simply average R, G, and B channels.\n\nStep-by-Step WCAG Calculation:\n1. Normalize 8-bit sRGB values (`0–255`) to `0.0–1.0` (`R_srgb = R / 255`, etc.).\n2. Apply gamma linearization to each channel `C`:\n   • If `C <= 0.04045`, `C_lin = C / 12.92`\n   • Else, `C_lin = ((C + 0.055) / 1.055) ^ 2.4`\n3. Weight channels by human eye luminosity sensitivity:\n   `L = 0.2126 × R_lin + 0.7152 × G_lin + 0.0722 × B_lin`\n4. Compute final ratio between the lighter color (`L1`) and darker color (`L2`):\n   `Contrast Ratio = (L1 + 0.05) / (L2 + 0.05)`.\n\nYou can test any foreground/background pair instantaneously in our Color Converter tool.',
          km: 'កម្រិតពន្លឺ L ត្រូវគណនាដោយផ្អែកលើការយល់ឃើញរបស់ភ្នែកមនុស្ស ដោយពន្លឺពណ៌បៃតងមានឥទ្ធិពលខ្លាំងជាងគេ (៧១.៥%) បន្ទាប់មកពណ៌ក្រហម (២១.២%) និងពណ៌ខៀវ (៧.២%)។ រូបមន្តកុងត្រាសចុងក្រោយគឺ (L1 + 0.05) / (L2 + 0.05)។',
        },
      },
      {
        id: 'accessible-palette-tips',
        title: {
          en: '4. Practical Tips for Khmer Typography, Dark Mode & UI States',
          km: '៤. គន្លឹះជាក់ស្តែងសម្រាប់អក្សរខ្មែរ Dark Mode និង UI States',
        },
        content: {
          en: 'Khmer script features delicate stacked subscripts (ជើង) and overhead vowel/diacritic marks that become hard to distinguish under weak contrast or tiny font sizes:\n\n1. **Mind Thin Subscripts in Khmer:** Even if a Latin font passes 4.5:1 at 12px, complex Khmer stacks need comfortable sizing (`14px–16px` minimum body text) and strong contrast (`≥ 6:1` ideal).\n2. **Avoid Stark `#000000` on `#FFFFFF`:** Pure black on pure white creates harsh halation for astigmatic or dyslexic readers. Prefer deep slate (`#0F172A`) on `#FFFFFF` in light mode, and `#F1F5F9` on `#0F172A` in dark mode.\n3. **Audit Interactive States & Focus Rings:** Ensure `:hover`, `:disabled`, placeholder text, and `:focus-visible` keyboard outlines are clearly distinguishable.\n4. **Never Communicate by Color Alone:** Always pair red/green error and success borders with explicit icons and descriptive labels so color-blind users never miss critical form feedback.',
          km: 'អក្សរខ្មែរមានជើង និងស្រៈច្រើនជាន់ ដូច្នេះគួរប្រើទំហំអក្សរយ៉ាងតិច 14px-16px និងកម្រិតកុងត្រាសខ្ពស់។ ជៀសវាងការប្រើខ្មៅសុទ្ធលើសសុទ្ធ និងត្រូវមាន Icon អមជាមួយពណ៌ជានិច្ចដើម្បីជួយអ្នកពិការភាពពណ៌។',
        },
      },
      {
        id: 'automated-contrast-testing',
        title: {
          en: '5. Auditing Contrast Automatically in Chrome DevTools & Lighthouse',
          km: '៥. របៀបត្រួតពិនិត្យកម្រិតកុងត្រាសដោយស្វ័យប្រវត្តិក្នុង Chrome DevTools & Lighthouse',
        },
        content: {
          en: 'Before releasing any landing page, dashboard, or mobile web app, combine manual color token checks with automated browser audits:\n\n1. **Chrome DevTools Element Inspector:** Hover over any text element with the DevTools inspect cursor; the floating tooltip displays its live contrast ratio alongside a green checkmark or warning icon for AA/AAA compliance.\n2. **Color Picker Contrast Lines:** Clicking a color swatch inside the Styles pane reveals visual contrast threshold curves right inside the picker so you can drag lightness down until it passes.\n3. **Lighthouse Accessibility Audit:** Run Lighthouse inside DevTools to scan the entire DOM for low-contrast buttons, muted badges, and missing focus indicators.\n4. **Simulate Color Blindness:** Open the **Rendering** drawer in DevTools (`Ctrl+Shift+P` → "Show Rendering") and toggle *Emulate vision deficiencies* (Protanopia, Deuteranopia, Blurred vision) to experience your UI first-hand.',
          km: 'អ្នកអាចប្រើ Chrome DevTools Element Inspector និង Lighthouse Accessibility Audit ដើម្បីពិនិត្យកម្រិតកុងត្រាសដោយស្វ័យប្រវត្តិ ព្រមទាំងសាកល្បងមុខងារ Emulate vision deficiencies ដើម្បីមើលថា UI ងាយស្រួលអានសម្រាប់អ្នកពិការភាពពណ៌ដែរឬទេ។',
        },
      },
    ],
  },
  {
    slug: 'salary-tax-and-withholding-tax-calculation-cambodia',
    title: {
      en: 'Tax on Salary & Withholding Tax Regulations in Cambodia: A Practical Guide',
      km: 'មគ្គុទ្ទេសក៍គណនាពន្ធលើប្រាក់បៀវត្ស និងពន្ធកាត់ទុកនៅកម្ពុជា',
    },
    summary: {
      en: 'A detailed reference guide on Cambodian General Department of Taxation (GDT) progressive salary tax brackets, dependent relief deductions, a full worked KHR tax calculation, and GDT exchange rate rules.',
      km: 'ស្វែងយល់លម្អិតអំពីកាំពន្ធលើប្រាក់បៀវត្សតាមអត្រាកើនតាមថ្នាក់ នៃអគ្គនាយកដ្ឋានពន្ធដារ (GDT) ប្រាក់បន្ទុកគ្រួសារ និងឧទាហរណ៍គណនាជាក់ស្តែង។',
    },
    publishedAt: '2026-11-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'khmer',
    tags: ['Cambodia Tax', 'GDT', 'Salary Tax', 'Tax Brackets', 'Finance', 'Loan Calculator'],
    relatedToolSlugs: ['loan-calculator', 'percentage-calculator'],
    sections: [
      {
        id: 'tax-on-salary-overview',
        title: {
          en: '1. Overview of Tax on Salary (ToS) in the Kingdom of Cambodia',
          km: '១. ទិដ្ឋភាពទូទៅនៃពន្ធលើប្រាក់បៀវត្ស (ToS) ក្នុងព្រះរាជាណាចក្រកម្ពុជា',
        },
        content: {
          en: 'Under Cambodia\'s Law on Taxation administered by the General Department of Taxation (GDT) within the Ministry of Economy and Finance, every employer operating in the Kingdom is legally required to calculate, withhold, and remit **Tax on Salary (ToS — ពន្ធលើប្រាក់បៀវត្ស)** from monthly employee payrolls.\n\nTax residency determines how rates apply:\n• **Resident Employees** (domiciled in Cambodia or physically present ≥ 183 days in any 12-month period) are taxed on worldwide salary under progressive marginal brackets from **0% to 20%**, and may claim dependent family deductions.\n• **Non-Resident Employees** are subject to a **flat 20% withholding tax** on Cambodian-source salary with zero tax-free threshold or dependent relief.\n• **Fringe Benefits** (company cars for personal use, housing allowances, low-interest employee loans) are taxed separately as Tax on Fringe Benefits (ToFB) at a flat **20%** on market value.',
          km: 'យោងតាមច្បាប់ស្តីពីសារពើពន្ធនៃអគ្គនាយកដ្ឋានពន្ធដារ (GDT) និយោជកនៅកម្ពុជាមានកាតព្វកិច្ចកាត់ទុកពន្ធលើប្រាក់បៀវត្សប្រចាំខែរបស់និយោជិត តាមអត្រាកើនតាមថ្នាក់ពី ០% ទៅ ២០% ចំពោះនិវាសនជន និង ២០% ថេរចំពោះអនិវាសនជន។',
        },
      },
      {
        id: 'progressive-tax-brackets',
        title: {
          en: '2. Official Progressive Tax Brackets & Worked Payroll Example (KHR)',
          km: '២. កាំពន្ធលើប្រាក់បៀវត្សតាមអត្រាកើនតាមថ្នាក់ និងឧទាហរណ៍គណនាជាក់ស្តែង',
        },
        content: {
          en: 'Monthly taxable salary (after subtracting statutory **150,000 KHR** per minor/studying dependent child and non-working spouse) is taxed across five marginal brackets:\n\n• **Bracket 1 (0%):** `0` – `1,500,000 KHR`\n• **Bracket 2 (5%):** `1,500,001` – `2,000,000 KHR` (Quick subtraction: `Salary × 5% − 75,000`)\n• **Bracket 3 (10%):** `2,000,001` – `8,500,000 KHR` (Quick subtraction: `Salary × 10% − 175,000`)\n• **Bracket 4 (15%):** `8,500,001` – `12,500,000 KHR` (Quick subtraction: `Salary × 15% − 600,000`)\n• **Bracket 5 (20%):** Over `12,500,000 KHR` (Quick subtraction: `Salary × 20% − 1,225,000`)\n\nWorked Example:\nSuppose a resident employee earns **$1,200 USD** gross/month at a GDT exchange rate of `4,050 KHR/USD`, and has 2 dependent children:\n1. Gross Salary in KHR = `1,200 × 4,050` = **4,860,000 KHR**.\n2. Dependent Relief = `2 × 150,000` = **300,000 KHR**.\n3. Taxable Base = `4,860,000 − 300,000` = **4,560,000 KHR** (falls in Bracket 3: 10%).\n4. Monthly ToS = `(4,560,000 × 10%) − 175,000` = `456,000 − 175,000` = **281,000 KHR** (~$69.38 USD).',
          km: 'កាំពន្ធប្រចាំខែចែកជា ៥ ថ្នាក់ (០%, ៥%, ១០%, ១៥%, ២០%) ដោយកាត់បន្ថយបន្ទុកគ្រួសារ ១៥០,០០០ រៀលក្នុងម្នាក់។ ឧទាហរណ៍៖ ប្រាក់ខែ ៤,៨៦០,០០០ រៀល មានកូន ២ នាក់ នៅសល់មូលដ្ឋានគិតពន្ធ ៤,៥៦០,០០០ រៀល ត្រូវបង់ពន្ធ (៤,៥៦០,០០០ × ១០%) − ១៧៥,០០០ = ២៨១,០០០ រៀល។',
        },
      },
      {
        id: 'simple-vs-reducing-balance-loan',
        title: {
          en: '3. Withholding Tax (WHT) on Services, Rent & Interest in Cambodia',
          km: '៣. ពន្ធកាត់ទុក (Withholding Tax) លើសេវាកម្ម ថ្លៃឈ្នួល និងការប្រាក់',
        },
        content: {
          en: 'Beyond payroll, resident Cambodian enterprises paying third-party individuals or unregistered suppliers must withhold tax at source before remitting payment:\n\n• **15% WHT:** Payments to resident natural persons for consulting, management, technical, or professional services (and royalties/intangibles).\n• **10% WHT:** Rental of immovable property (office, warehouse, shopfront) or movable assets paid to a non-VAT-registered landlord.\n• **14% WHT:** Cross-border payments for services, royalties, interest, or dividends paid to **non-resident** overseas vendors.\n\nMeanwhile, if you are comparing bank financing vs personal loans in Cambodia, remember that **Reducing Balance** loans charge interest only on the remaining unpaid principal (`M = P × [r(1+r)^n] / [(1+r)^n - 1]`), whereas **Flat Rate** loans charge interest on the initial principal every month—nearly doubling your effective borrowing cost.',
          km: 'ក្រៅពីពន្ធលើប្រាក់បៀវត្ស ក្រុមហ៊ុននៅកម្ពុជាត្រូវកាត់ទុកពន្ធ (WHT) ១៥% លើសេវាកម្មប្រឹក្សាពីបុគ្គលមិនចុះបញ្ជីអាករ ១០% លើថ្លៃជួលអចលនទ្រព្យ និង ១៤% លើការទូទាត់ទៅក្រៅប្រទេស។',
        },
      },
      {
        id: 'tax-compliance-best-practices',
        title: {
          en: '4. GDT Filing Deadlines, NBC Exchange Rates & NSSF Contributions',
          km: '៤. កាលបរិច្ឆេទប្រកាសពន្ធ អត្រាប្តូរប្រាក់ NBC និងបេឡាជាតិសន្តិសុខសង្គម (NSSF)',
        },
        content: {
          en: 'Although most private-sector salaries in Cambodia are denominated in US Dollars, all official GDT tax declarations must be computed and paid strictly in **Cambodian Riel (KHR)**. Follow these operational compliance rules:\n\n1. **Official Exchange Rate:** For Tax on Salary, enterprises apply the official daily exchange rate announced by the **National Bank of Cambodia (NBC) on the 15th** of the relevant tax month (or the preceding business day if the 15th is a holiday).\n2. **Monthly Filing Window:** Monthly payroll and withholding tax returns are filed online via the **GDT e-Filing** portal (or Tol/ToS systems) by the **25th of the following month** (paper filings by the 20th).\n3. **NSSF (ប.ស.ស.):** Employers must also register staff with the National Social Security Fund for Occupational Risk, Health Care, and Pension contributions—helping ensure employees remain covered and compliant with Ministry of Labour inspections.',
          km: 'ការប្រកាសពន្ធត្រូវគិតជាប្រាក់រៀល ដោយប្រើអត្រាប្តូរប្រាក់ផ្លូវការរបស់ធនាគារជាតិនៃកម្ពុជានៅថ្ងៃទី ១៥ នៃខែនីមួយៗ និងប្រកាសតាមប្រព័ន្ធ GDT e-Filing ត្រឹមថ្ងៃទី ២៥ នៃខែបន្ទាប់ ព្រមទាំងចុះបញ្ជី ប.ស.ស. ឱ្យបានត្រឹមត្រូវ។',
        },
      },
      {
        id: 'salary-takehome-checklist',
        title: {
          en: '5. Estimating Net Take-Home Pay vs Gross Salary in Job Offers',
          km: '៥. របៀបប៉ាន់ស្មានប្រាក់ខែសុទ្ធ (Net Pay) ធៀបនឹងប្រាក់ខែសរុប (Gross Salary)',
        },
        content: {
          en: 'When negotiating employment contracts in Cambodia, always clarify whether the offered figure is **Gross Salary** (before statutory ToS and employee NSSF deductions) or **Net Salary** (where the employer absorbs the tax burden—often called "tax-on-tax" gross-up).\n\nQuick Net-Pay Verification Steps:\n1. Convert USD gross pay into KHR using the official monthly GDT rate (~4,050 KHR/USD).\n2. Subtract family dependent allowances (`150,000 KHR` × eligible dependents registered with HR via birth/marriage certificates).\n3. Apply the progressive GDT marginal bracket formula to calculate Tax on Salary.\n4. Deduct employee NSSF pension contribution (2% of contributory wage capped under the statutory NSSF ceiling).\n\nUsing our Percentage Calculator and Loan Calculator alongside this schedule helps employees plan monthly savings, rent, and loan affordability accurately.',
          km: 'ពេលចរចាប្រាក់ខែ ត្រូវសួរឱ្យច្បាស់ថាជា Gross Salary ឬ Net Salary។ ដើម្បីដឹងប្រាក់ខែសុទ្ធ ត្រូវបម្លែងជាប្រាក់រៀល កាត់បន្ថយប្រាក់បន្ទុកគ្រួសារ ១៥០,០០០ រៀល/ម្នាក់ គណនាពន្ធតាមកាំ និងដកភាគទាន ប.ស.ស. ២% ជាការស្រេច។',
        },
      },
    ],
  },
  {
    slug: 'data-encoding-standards-base64-url-hex-guide',
    title: {
      en: 'Complete Guide to Data Encoding: Base64, URL Encoding & Hexadecimal',
      km: 'មគ្គុទ្ទេសក៍ពេញលេញអំពីស្តង់ដារ Encoding៖ Base64, URL Encoding និង Hex',
    },
    summary: {
      en: 'A deep architectural dive into binary-to-text encoding algorithms, RFC 4648 Base64 bit-shifting and Base64URL, RFC 3986 URI percent-encoding for UTF-8 and Khmer script, and security pitfalls.',
      km: 'ស្វែងយល់លម្អិតអំពីក្បួនបម្លែងទិន្នន័យពី Binary ទៅជា Text ស្តង់ដារ Base64 តាម RFC 4648 ការបម្លែង URL Percent-Encoding តាម RFC 3986 និងការប្រើប្រាស់ក្នុង Web API។',
    },
    publishedAt: '2026-11-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'developer',
    tags: ['Base64', 'URL Encoding', 'Hexadecimal', 'Web Development', 'RFC 4648', 'APIs'],
    relatedToolSlugs: ['base64-encoder-decoder', 'url-encoder-decoder'],
    sections: [
      {
        id: 'why-encoding-is-not-encryption',
        title: {
          en: '1. Encoding vs Encryption vs Hashing: Clearing the Biggest Security Myth',
          km: '១. ភាពខុសគ្នារវាង Encoding, Encryption និង Hashing',
        },
        content: {
          en: 'Junior engineers frequently confuse encoding, encryption, and hashing—a mistake that causes critical data breaches when passwords or private tokens are stored in Base64:\n\n• **Encoding (`Base64`, `Percent-Encoding`, `Hex`):** Reversible formatting using a completely public specification so binary bytes travel safely over text-only protocols (HTTP URLs, JSON strings, SMTP emails). Encoding provides **zero confidentiality**—anyone can decode Base64 in milliseconds without a key.\n• **Encryption (`AES-256-GCM`, `RSA`):** Reversible scrambling designed specifically to hide sensitive secrets. Without the secret decryption key, ciphertext appears random.\n• **Hashing (`SHA-256`, `Argon2id`):** A one-way mathematical digest converting arbitrary input into a fixed-length fingerprint. Hashes cannot be reversed back to original input.\n\nRule of thumb: Never rely on Base64 to "hide" API keys, user IDs, or credentials in client-side JavaScript or URL parameters.',
          km: 'Encoding គ្រាន់តែជាការបម្លែងទម្រង់ទិន្នន័យឱ្យស្រួលបញ្ជូនតាមបណ្តាញប៉ុណ្ណោះ មិនមែនជាការការពារសុវត្ថិភាពទិន្នន័យឡើយ នរណាក៏អាច Decode បានវិញដែរ។ ចំណែក Encryption ទាមទារកូនសោសម្ងាត់ ហើយ Hashing គឺជាក្បួនមួយផ្លូវមិនអាចបកក្រោយបានឡើយ។',
        },
      },
      {
        id: 'base64-mathematical-mechanics',
        title: {
          en: '2. Bit-Shifting Mechanics of Base64 & URL-Safe Base64URL (RFC 4648)',
          km: '២. ក្បួនគណនា Bit-Shifting នៃស្តង់ដារ Base64 និង Base64URL (RFC 4648)',
        },
        content: {
          en: 'Standard Base64 encodes arbitrary 8-bit binary data using 64 printable ASCII symbols: `A–Z` (0–25), `a–z` (26–51), `0–9` (52–61), `+` (62), and `/` (63), with `=` used for padding.\n\nStep-by-Step Worked Example (encoding `"Kh"`):\n1. Convert ASCII characters to 8-bit binary: `\'K\'` = `75` (`01001011`), `\'h\'` = `104` (`01101000`).\n2. Concatenate the 16 bits and split into 6-bit groups (pad the trailing group with zeroes): `010010` (18), `110110` (54), `100000` (32).\n3. Map each 6-bit index via the Base64 table: `18 → S`, `54 → 2`, `32 → g`.\n4. Because input had 2 bytes (16 bits instead of a 24-bit multiple of 3), append one `=` padding character → **`"S2g="`**.\n\nNote on **Base64URL** (used inside JWTs and OAuth): Standard `+` and `/` break URLs, so Base64URL replaces `+` with `-`, `/` with `_`, and typically omits trailing `=` padding. Because 3 input bytes expand into 4 Base64 characters, Base64 always adds roughly **33% size overhead**.',
          km: 'Base64 យកទិន្នន័យ 3 Bytes (24 Bits) បំបែកជា 4 ចំណែក (6 Bits ក្នុងមួយចំណែក) ហើយបម្លែងទៅជាតួអក្សរ ASCII ចំនួន ៦៤ តួ ដោយបង្កើនទំហំទិន្នន័យប្រមាណ ៣៣%។ ចំណែក Base64URL ត្រូវប្រើក្នុង JWT ដោយប្តូរ + ទៅ - និង / ទៅ _ ដើម្បីកុំឱ្យប៉ះពាល់ដល់ URL។',
        },
      },
      {
        id: 'url-percent-encoding-rfc-3986',
        title: {
          en: '3. URL Percent-Encoding, `encodeURI` vs `encodeURIComponent` & Khmer UTF-8',
          km: '៣. ស្តង់ដារ URL Percent-Encoding និងការបម្លែងអក្សរខ្មែរ UTF-8',
        },
        content: {
          en: 'Under RFC 3986, Uniform Resource Identifiers (URIs) may only contain unreserved ASCII characters (`A–Z`, `a–z`, `0–9`, `-`, `_`, `.`, `~`) and specific structural delimiters (`:`, `/`, `?`, `#`, `&`, `=`). Any space, special delimiter inside a value, or non-ASCII Unicode text—including Khmer script—must be **percent-encoded** by converting each UTF-8 byte into `%XX` uppercase hex.\n\nWorked Khmer UTF-8 Example (encoding `"ខ្មែរ"`):\n• `ខ` (`U+1781`) → UTF-8 bytes `E1 9E 81` → `%E1%9E%81`\n• `្` (`U+17D2`) → UTF-8 bytes `E1 9F 92` → `%E1%9F%92`\n• `ម` (`U+1798`) → UTF-8 bytes `E1 9E 98` → `%E1%9E%98`\n• `ែ` (`U+17C2`) → UTF-8 bytes `E1 9F 82` → `%E1%9F%82`\n• `រ` (`U+179A`) → UTF-8 bytes `E1 9E 9A` → `%E1%9E%9A`\nResult: `%E1%9E%81%E1%9F%92%E1%9E%98%E1%9F%82%E1%9E%9A`.\n\n**Crucial JavaScript Tip (`encodeURI` vs `encodeURIComponent`):** Use `encodeURI()` only on a *complete* URL because it leaves `/`, `?`, `=`, and `&` intact. Always use `encodeURIComponent()` on individual query parameter values so an `&` or `=` inside user input cannot corrupt surrounding URL parameters!',
          km: 'តួអក្សរពិសេស ចន្លោះទំនេរ និងអក្សរខ្មែរត្រូវបម្លែងជា UTF-8 Percent-Encoding (%XX)។ ក្នុង JavaScript ត្រូវប្រើ encodeURI() សម្រាប់ URL ទាំងមូល និង encodeURIComponent() សម្រាប់តម្លៃ Query Parameter នីមួយៗ។',
        },
      },
      {
        id: 'hex-and-utf8-pitfalls',
        title: {
          en: '4. Hexadecimal Encoding & Avoiding `btoa()` Unicode Crashes',
          km: '៤. ការប្រើប្រាស់ Hexadecimal និងការជៀសវាង Error ពេល Encode អក្សរខ្មែរជាមួយ btoa()',
        },
        content: {
          en: 'Hexadecimal (Base16) represents each byte as two hex digits (`00–FF`), doubling data size (100% overhead) but making binary hashes, MAC addresses, and raw byte buffers effortless for engineers to read side-by-side.\n\nMeanwhile, one classic browser bug catches nearly every developer working with Cambodian text: JavaScript\'s legacy `btoa("ខ្មែរ")` throws `InvalidCharacterError: The string to be encoded contains characters outside of the Latin1 range`! That happens because `btoa()` only accepts single-byte Latin1 code points (`0–255`). Modern applications—including our Base64 Encoder—first serialize strings to UTF-8 bytes via `new TextEncoder().encode(text)` before Base64 conversion, guaranteeing lossless encoding for Khmer, emoji, and all international scripts.',
          km: 'អនុគមន៍ btoa() ចាស់ក្នុង JavaScript នឹងចេញ Error ប្រសិនបើអ្នកដាក់អក្សរខ្មែរចូលផ្ទាល់។ ដំណោះស្រាយត្រឹមត្រូវគឺត្រូវបម្លែងអក្សរទៅជា UTF-8 Bytes ជាមួយ TextEncoder() ជាមុនសិនមុននឹងធ្វើ Base64។',
        },
      },
      {
        id: 'data-uris-and-api-patterns',
        title: {
          en: '5. When to Use Data URIs vs Multipart Uploads in Production Apps',
          km: '៥. ការប្រើប្រាស់ Base64 Data URI ធៀបនឹងការបង្ហោះឯកសារ Multipart Upload',
        },
        content: {
          en: 'A common pattern in frontend engineering is embedding small icons or generated QR codes directly inside HTML or CSS using Data URIs (`data:image/png;base64,iVBORw0KGgo...`). While Data URIs eliminate extra HTTP round-trips for tiny assets under 2–4 KB, overusing Base64 for large photos or PDFs creates severe performance regressions:\n\n• **33% Bloat + Disabled Browser Caching:** A 1 MB JPEG image balloons to ~1.33 MB of Base64 text, slowing down HTML parsing and preventing the browser from caching the image separately across page navigations.\n• **Use `multipart/form-data` or Signed Object URLs for Uploads:** Always upload user avatars, invoices, and documents as raw binary blobs rather than wrapping large files inside Base64 JSON payloads.\n\nReserve Base64 for small cryptographic signatures, JWT headers/claims, compact SVG/PNG previews, and binary metadata inside JSON configs.',
          km: 'Base64 Data URI ល្អសម្រាប់រូបភាពតូចៗក្រោម 2-4 KB ប៉ុណ្ណោះ។ សម្រាប់រូបភាពធំៗ ឬ PDF គួរប្រើ multipart/form-data ជំនួសវិញ ដើម្បីកុំឱ្យទំហំ Payload កើនឡើង ៣៣% និងបាត់បង់ការរក្សា Cache របស់ Browser។',
        },
      },
    ],
  },
  {
    slug: 'khmer-unicode-typography-and-rendering-engine-guide',
    title: {
      en: 'Khmer Unicode Typography & Complex Font Rendering Engine Guide',
      km: 'មគ្គុទ្ទេសក៍អក្សរសិល្ប៍យូនីកូដខ្មែរ និងដំណើរការ Rendering អក្សរខ្មែរលើកុំព្យូទ័រ',
    },
    summary: {
      en: 'A technical exploration of the Khmer Unicode block (U+1780 to U+17FF), legacy Limon vs Unicode migration, OpenType HarfBuzz shaping engines, consonant stacking (ជើង), and zero-width space segmentation.',
      km: 'ស្វែងយល់លម្អិតអំពីប្លុកយូនីកូដខ្មែរ (U+1780 ដល់ U+17FF) ដំណើរការតម្រៀបជើងអក្សររបស់ HarfBuzz OpenType និងការប្រើប្រាស់ Zero-Width Space លើគេហទំព័រ។',
    },
    publishedAt: '2026-11-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'khmer',
    tags: ['Khmer Unicode', 'Typography', 'OpenType', 'HarfBuzz', 'Fonts', 'CSS'],
    relatedToolSlugs: ['khmer-text-utilities', 'khmer-unicode-sorter', 'khmer-number-converter'],
    sections: [
      {
        id: 'unicode-standard-history',
        title: {
          en: '1. From Legacy Limon Hacks to Standardized Khmer Unicode (U+1780–U+17FF)',
          km: '១. ប្រវត្តិ និងរចនាសម្ព័ន្ធនៃស្តង់ដារយូនីកូដខ្មែរ (ISO 10646)',
        },
        content: {
          en: 'During the 1990s and early 2000s, before universal operating system support, Cambodian desktop publishing relied on non-standard legacy 8-bit fonts such as **Limon** and **ABC**. These fonts visually replaced Latin ASCII keys (`a`, `b`, `c`, `A`, `B`) with Khmer glyph fragments. While documents printed cleanly if the exact font was installed, searching, copying, sorting, or rendering on mobile phones produced unreadable gibberish (`kñúM` instead of `ខ្ញុំ`).\n\nIntroduced in Unicode 3.0 (1999) and finalized through collaborative efforts such as the KhmerOS project, the **Khmer Unicode Block (`U+1780–U+17FF`)** plus **Khmer Symbols (`U+19E0–U+19FF`)** assigned every phoneme a permanent global code point:\n• **33 Consonants (ព្យញ្ជនៈ):** `ក` (`U+1780`) through `អ` (`U+17A2`)\n• **Independent Vowels (ស្រៈពេញតួ):** `ឣ` (`U+17A3`) through `ឳ` (`U+17B3`)\n• **Dependent Vowels (ស្រៈនិស្ស័យ):** `ា` (`U+17B6`) through `ៅ` (`U+17C5`)\n• **Coeng Subscript Sign (ជើង):** `U+17D2` (invisible joiner triggering subscript stacking)\n• **Diacritics & Signs:** និគ្គហិត `ំ` (`U+17C6`), រះមុខ `ះ` (`U+17C7`), បន្តក់ `់` (`U+17CB`), ត្រីសព្ទ `៊` (`U+17CA`), មូសិកទន្ត `៉` (`U+17C9`), and numerals `០–៩` (`U+17E0–U+17E9`).',
          km: 'មុនពេលមានយូនីកូដ ការវាយអត្ថបទខ្មែរពឹងផ្អែកលើពុម្ពអក្សរចាស់ៗដូចជា Limon ដែលធ្វើឱ្យមិនអាច Search ឬបើកលើទូរស័ព្ទបានឡើយ។ យូនីកូដខ្មែរ (U+1780 ដល់ U+17FF) បានកំណត់លេខកូដអន្តរជាតិត្រឹមត្រូវសម្រាប់ព្យញ្ជនៈ ស្រៈ ជើងអក្សរ លេខ និងសញ្ញាវណ្ណយុត្តិខ្មែរទាំងអស់។',
        },
      },
      {
        id: 'opentype-shaping-engine',
        title: {
          en: '2. How OpenType Shaping Engines (HarfBuzz & DirectWrite) Render Khmer Clusters',
          km: '២. ដំណើរការតម្រៀបស្រៈ និងជើងអក្សររបស់ម៉ាស៊ីន OpenType (HarfBuzz)',
        },
        content: {
          en: 'Unlike Latin scripts where characters sit side-by-side in typed order, Khmer is a complex abugida script requiring multi-pass **OpenType shaping** (`GSUB` glyph substitution and `GPOS` glyph positioning) powered by engines like **HarfBuzz** (Chrome, Android, macOS, Linux) and **DirectWrite** (Windows):\n\n1. **Subscript Consonant Stacking (ជើង):** Typing Consonant + `Coeng (U+17D2)` + Consonant (e.g., `ក + ្ + ត`) instructs the shaper to replace `U+17D2 + ត` with the subscript glyph `្ត` anchored beneath `ក` → `ក្ត`.\n2. **Visual Vowel Reordering:** In logical Unicode storage, the consonant always precedes the vowel—even for pre-base vowels! For `"គេ"`, memory stores `គ (U+1782)` followed by `េ (U+17C1)`. The shaper visually slides `េ` to the LEFT of the cluster (including before any subscripts, as in `"ក្តេ"` → `េ` wraps left of `ក្ត`).\n3. **Split Two-Part Vowels:** Vowels like `ោ` (`U+17C4`) and `ៅ` (`U+17C5`) split around the entire consonant cluster, placing `េ` on the left and `ា`/`ួ` on the right.\n4. **Multi-Layer Vertical Height:** A single Khmer syllable can stack 4 vertical levels (e.g., `ស្ត្រី` or `ព្រឹត្តិ`), requiring generous CSS `line-height` (`1.7–1.9`) and quality fonts like **Kantumruy Pro**, **Battambang**, or **Noto Sans Khmer** so diacritics never clip.',
          km: 'អក្សរខ្មែរមិនមែនដើរពីឆ្វេងទៅស្តាំត្រង់ៗនោះទេ។ ពេលវាយ ស្រៈអេ ត្រូវវាយក្រោយព្យញ្ជនៈ ប៉ុន្តែម៉ាស៊ីន Rendering (HarfBuzz/DirectWrite) នឹងរុញរូបរាងស្រៈទៅនៅខាងមុខវិញ។ គេហទំព័រខ្មែរត្រូវកំណត់ line-height ឱ្យធំល្មម (1.7-1.9) ដើម្បីកុំឱ្យដាច់ជើង ឬវណ្ណយុត្តិខាងលើ។',
        },
      },
      {
        id: 'zero-width-space-line-breaking',
        title: {
          en: '3. Zero-Width Space (ZWSP), Collation Sorting & Search Indexing Pitfalls',
          km: '៣. សារៈសំខាន់នៃ Zero-Width Space (ZWSP) ការតម្រៀបអក្ខរក្រម និងការស្វែងរក',
        },
        content: {
          en: 'Written Khmer omits visible spaces between individual words, reserving spaces for phrase boundaries and clauses. Historically, to stop browsers from snapping words mid-syllable at line ends, typists inserted invisible **Zero-Width Space (`ZWSP`, `U+200B`)** characters between words—or accidentally left **Zero-Width Non-Joiners (`ZWNJ`, `U+200C`)** and **Zero-Width Joiners (`ZWJ`, `U+200D`)** from mobile keyboards.\n\nWhy Invisible Characters Break Software:\n• **Broken Exact Search & Database Lookups:** `"ភ្នំពេញ"` with a hidden `U+200B` between `ភ្នំ` and `ពេញ` will NOT equal `"ភ្នំពេញ"` without one in SQL `WHERE` clauses or JavaScript `===` checks!\n• **Broken Alphabetical Sorting:** Naive JavaScript `.sort()` compares UTF-16 code units rather than Cambodian Chuon Nath dictionary order (`ក ខ គ ឃ ង...` followed by vowels and subscripts).\n\nModern browsers now ship built-in ICU dictionary word segmentation (`Intl.Segmenter`) for Khmer line-wrapping, meaning clean web text should strip stray ZWSPs from database keys using our **Khmer Text Utilities** and sort lists cleanly using `Intl.Collator("km")` via our **Khmer Unicode Sorter**.',
          km: 'តួអក្សរមើលមិនឃើញ ZWSP (U+200B) អាចធ្វើឱ្យការស្វែងរកក្នុង Database ឬការប្រៀបធៀប String ខុសគ្នា ទោះបីមើលដោយភ្នែកឃើញដូចគ្នាក៏ដោយ។ អ្នកអភិវឌ្ឍន៍គួរលុប ZWSP ចេញពីទិន្នន័យមុនរក្សាទុក និងប្រើ Intl.Collator("km") សម្រាប់តម្រៀបតាមអក្ខរក្រមខ្មែរ។',
        },
      },
      {
        id: 'unicode-normalization-and-css',
        title: {
          en: '4. Web Typography Checklist: Font Fallback, `lang="km"` & Character Order',
          km: '៤. គន្លឹះ CSS និង Unicode Normalization សម្រាប់គេហទំព័រភាសាខ្មែរ',
        },
        content: {
          en: 'Building clean, readable Cambodian websites requires careful attention to both CSS typography and Unicode character ordering:\n\n1. **Never Mix Upper-Level Fonts with Tight Line-Height:** Set `line-height: 1.75` or `1.8` on Khmer paragraphs (`[lang="km"]`) so tall subscripts and stacked diacritics (`៉`, `៊`, `៌`) never collide with adjacent lines.\n2. **Keep Consonant-Before-Vowel Logical Order:** Modern keyboards enforce Khmer Unicode canonical ordering (Consonant → Coeng+Subscript → Register Shifter → Vowel → Final Diacritic). Mixing `្រ` before `៉` or typing `ំ` in the wrong slot causes visual "dotted circles" (`◌`) on macOS and Android.\n3. **Use Google Fonts with Full Khmer Subsets:** Load `Kantumruy Pro` or `Noto Sans Khmer` with `subsets: ["khmer", "latin"]` so mixed English-Khmer paragraphs align smoothly without awkward baseline jumps.',
          km: 'គេហទំព័រខ្មែរគួរកំណត់ line-height: 1.75 ឡើងទៅដើម្បីកុំឱ្យដាច់ស្រៈ ឬជើងអក្សរ វាយតួអក្សរតាមលំដាប់ត្រឹមត្រូវជៀសវាងសញ្ញារង្វង់ដាច់ៗ (◌) និងប្រើពុម្ពអក្សរ Kantumruy Pro ឬ Noto Sans Khmer។',
        },
      },
    ],
  },
  {
    slug: 'cryptographic-hashing-and-uuid-v4-generation-guide',
    title: {
      en: 'Cryptographic Hashing & UUID v4 Architecture: A Web Developer Guide',
      km: 'មគ្គុទ្ទេសក៍ស្តីពី Cryptographic Hashing និងក្បួនបង្កើត UUID v4 សម្រាប់ Web Developer',
    },
    summary: {
      en: 'An engineering overview of SHA-256, MD5 collision vulnerabilities, password hashing (Argon2/bcrypt), RFC 4122/9562 UUID v4 bit anatomy, collision probability math, and CSPRNG browser APIs.',
      km: 'ស្វែងយល់លម្អិតអំពីក្បួន Hash ដូចជា SHA-256 និង MD5 ភាពធន់នឹងការជាន់គ្នា (Collisions) ស្តង់ដារ UUID v4 តាម RFC 4122 និងការបង្កើតលេខចៃដន្យប្រកបដោយសុវត្ថិភាព។',
    },
    publishedAt: '2026-11-21',
    updatedAt: '2026-12-01',
    author: 'Menglong Sambo',
    category: 'developer',
    tags: ['Cryptography', 'UUID', 'SHA-256', 'Hashing', 'Security', 'RFC 4122'],
    relatedToolSlugs: ['uuid-generator', 'password-generator', 'json-formatter'],
    sections: [
      {
        id: 'what-is-cryptographic-hash',
        title: {
          en: '1. Fundamentals of Cryptographic Hash Functions & Choosing the Right Algorithm',
          km: '១. មូលដ្ឋានគ្រឹះនៃមុខងារ Cryptographic Hash និងការជ្រើសរើសក្បួនត្រឹមត្រូវ',
        },
        content: {
          en: 'A cryptographic hash function deterministically maps an arbitrary-size byte stream (from a 1-character string to a 10 GB ISO disk image) into a fixed-length digest. Flipping a single input bit changes roughly 50% of the output digest bits—known as the **avalanche effect**.\n\nA production-safe cryptographic hash satisfies three formal guarantees:\n1. **Pre-Image Resistance:** Given digest `h`, finding any input `m` where `hash(m) = h` is computationally infeasible.\n2. **Second Pre-Image Resistance:** Given `m1`, finding a different `m2` with `hash(m1) = hash(m2)` is infeasible.\n3. **Collision Resistance:** Finding *any* distinct pair `(m1, m2)` with identical digests is infeasible.\n\nPractical Algorithm Guide:\n• **MD5 & SHA-1:** Cryptographically broken (practical collision attacks exist). Never use them for digital signatures, TLS certificates, or password storage—only for legacy non-security file checksums.\n• **SHA-256 / SHA-512 (SHA-2 family) & SHA-3:** Industry standards for verifying file integrity, Git/Merkle trees, HMAC signatures, and API webhook verification.\n• **Argon2id / bcrypt / scrypt:** Purpose-built *slow, salted* key-derivation functions. Never store user passwords with fast raw SHA-256 because GPUs can brute-force billions of SHA-256 guesses per second.',
          km: 'មុខងារ Hash បម្លែងទិន្នន័យទំហំណាក៏ដោយទៅជាកូដប្រវែងថេរ។ ក្បួន MD5 និង SHA-1 លែងមានសុវត្ថិភាពទៀតហើយ។ សម្រាប់ផ្ទៀងផ្ទាត់ឯកសារត្រូវប្រើ SHA-256 ហើយសម្រាប់រក្សាទុកពាក្យសម្ងាត់អ្នកប្រើប្រាស់ត្រូវតែប្រើ Argon2id ឬ bcrypt។',
        },
      },
      {
        id: 'uuid-v4-anatomy',
        title: {
          en: '2. Internal Bit Anatomy of RFC 4122 / RFC 9562 UUID Version 4 & Version 7',
          km: '២. រចនាសម្ព័ន្ធខាងក្នុងនៃលេខសម្គាល់ UUID v4 និង UUID v7',
        },
        content: {
          en: 'A Universally Unique Identifier (UUID) is a 128-bit integer displayed as 32 hexadecimal characters grouped by hyphens in an `8-4-4-4-12` pattern (e.g., `550e8400-e29b-41d4-a716-446655440000`). Distributed microservices use UUIDs as primary keys because multiple servers can generate guaranteed-unique IDs offline without coordinating through a central auto-increment counter.\n\nInside **UUID Version 4** (Pure Random):\n• **122 random bits:** Generated via a cryptographically secure source.\n• **4 Version bits:** Fixed to `0100` (hex digit `4` at the start of the 3rd group: `xxxx-xxxx-4xxx-...`).\n• **2 Variant bits:** Fixed to `10` (making the first hex digit of the 4th group always `8`, `9`, `a`, or `b`).\n\nCollision Math: There are `2^122 ≈ 5.3 × 10^36` possible UUID v4 values. By the Birthday Paradox, you would need to generate **2.71 quintillion (`2.71 × 10^18`)** UUIDs—equivalent to 1 billion per second continuously for 85 years—just to reach a 50% chance of one collision.\n\nNote on **UUID Version 7 (RFC 9562):** For high-write SQL databases (PostgreSQL, MySQL B-tree indexes), modern systems increasingly adopt **UUID v7**, which embeds a 48-bit millisecond Unix timestamp prefix followed by 74 random bits—combining global uniqueness with sequential index locality.',
          km: 'UUID v4 គឺជាលេខសម្គាល់ ១២៨ ប៊ីត ដែលមាន ១២២ ប៊ីតជាទិន្នន័យចៃដន្យសុទ្ធសាធ ធ្វើឱ្យឱកាសជាន់គ្នាស្ទើរតែស្មើសូន្យ។ សម្រាប់ប្រព័ន្ធ Database ទំនើប គេក៏អាចប្រើ UUID v7 ដែលតម្រៀបតាមពេលវេលា Timestamp បានលឿនជាងមុន។',
        },
      },
      {
        id: 'csprng-browser-security',
        title: {
          en: '3. Browser Cryptography: Why `Math.random()` Fails & `crypto.getRandomValues()` Wins',
          km: '៣. សុវត្ថិភាពក្នុង Browser៖ ភាពខុសគ្នារវាង Math.random() និង crypto.getRandomValues()',
        },
        content: {
          en: 'One of the most dangerous mistakes in JavaScript security is generating session tokens, password reset links, or UUIDs with `Math.random()`. Under the hood, V8 and other JS engines implement `Math.random()` using fast non-cryptographic pseudo-random algorithms (like `xorshift128+`). After observing just a handful of consecutive `Math.random()` outputs, an attacker using an SMT solver like Z3 can mathematically reconstruct the internal generator state and predict every future "random" token!\n\nCorrect Browser Standards:\n• Use `window.crypto.randomUUID()` (available in all modern HTTPS browsers) for instant RFC-compliant UUID v4 strings.\n• Use `window.crypto.getRandomValues(new Uint8Array(32))` when generating random passwords, cryptographic salts, or custom token alphabets—drawing entropy directly from your OS kernel CSPRNG (`/dev/urandom` on Linux/macOS, `BCryptGenRandom` on Windows).',
          km: 'ការបង្កើតលេខសម្គាល់សម្ងាត់មិនត្រូវប្រើ Math.random() ឡើយ ព្រោះវាជាក្បួនដែលគេអាចទាយដឹងជាមុនបាន។ ត្រូវតែប្រើ Web Crypto API "crypto.randomUUID()" ឬ "crypto.getRandomValues()" ដែលទាញយកភាពចៃដន្យពីប្រព័ន្ធប្រតិបត្តិការផ្ទាល់ (OS Kernel)។',
        },
      },
      {
        id: 'uuid-vs-ulid-nanoid',
        title: {
          en: '4. Practical Comparison: UUID v4 vs UUID v7 vs NanoID vs Auto-Increment IDs',
          km: '៤. ការប្រៀបធៀបជាក់ស្តែង៖ UUID v4, UUID v7, NanoID និង Auto-Increment IDs',
        },
        content: {
          en: 'Choosing the right record identifier format affects database performance, URL readability, and security:\n\n• **Sequential Integer (`1, 2, 3...`):** Fast in SQL databases, but leaks business volume ("/orders/1042") and invites ID enumeration attacks if authorization checks slip.\n• **UUID v4 (`36 chars`):** Globally unique across decoupled clients and microservices, ideal for public API IDs and distributed event logs, though purely random inserts cause mild B-tree fragmentation at very high scale.\n• **UUID v7 (`36 chars`):** Preserves standard UUID format while sorting chronologically by timestamp—solving B-tree fragmentation in PostgreSQL 17+ and MySQL.\n• **NanoID (`21 chars`, URL-safe):** Compact custom-alphabet IDs using CSPRNG (`crypto.getRandomValues`), great for short shareable links.\n\nFor most modern web apps, generating UUID v4 via `crypto.randomUUID()` offers zero dependencies, instant browser support, and universal database compatibility.',
          km: 'លេខ Auto-Increment ងាយស្រួលក្នុង SQL ប៉ុន្តែអាចឱ្យគេទាយដឹងចំនួនទិន្នន័យ។ UUID v4 និង UUID v7 មានសុវត្ថិភាព និងគ្មានការជាន់គ្នាឆ្លង Server ហើយ NanoID ស័ក្តិសមសម្រាប់តំណភ្ជាប់ URL ខ្លីៗ។',
        },
      },
    ],
  },
];

// Reading-speed constants used to estimate reading time from the guide's own
// content instead of a hardcoded value. English is measured in words; Khmer is
// measured in Khmer-script code points because Khmer is written without spaces
// between words, so whitespace word-splitting would undercount it badly.
const EN_WORDS_PER_MINUTE = 200;
const KM_CHARS_PER_MINUTE = 500;

/**
 * Estimates reading time from the guide's actual bilingual content. Both the
 * English and the Khmer versions are rendered on the page, so their minutes are
 * added together. The result replaces the previous hardcoded `readTime` values.
 */
function estimateReadTime(guide: Omit<GuideArticle, 'readTime'>): string {
  const enText = [
    guide.summary.en,
    ...guide.sections.map((section) => `${section.title.en} ${section.content.en}`),
  ].join(' ');
  const kmText = [
    guide.summary.km,
    ...guide.sections.map((section) => `${section.title.km} ${section.content.km}`),
  ].join(' ');

  const enWords = (enText.match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) ?? []).length;
  const kmChars = (kmText.match(/[\u1780-\u17FF]/g) ?? []).length;

  const minutes = enWords / EN_WORDS_PER_MINUTE + kmChars / KM_CHARS_PER_MINUTE;
  return `${Math.max(1, Math.round(minutes))} min read`;
}

export const GUIDES: GuideArticle[] = GUIDE_SOURCE.map((guide) => ({
  ...guide,
  readTime: estimateReadTime(guide),
}));

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
