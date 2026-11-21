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

export const GUIDES: GuideArticle[] = [
  {
    slug: 'cambodian-riel-currency-and-number-system',
    title: {
      en: 'Complete Guide to Cambodian Riel (KHR) & Khmer Numerals',
      km: 'មគ្គុទ្ទេសក៍ពេញលេញអំពីប្រាក់រៀលខ្មែរ (KHR) និងប្រព័ន្ធលេខខ្មែរ',
    },
    summary: {
      en: 'An in-depth guide exploring the historical origins of Khmer numerals (០-៩), linguistic counting structures, official National Bank of Cambodia formatting rules, and invoice word spelling.',
      km: 'ស្វែងយល់លម្អិតអំពីប្រភពដើមនៃលេខខ្មែរ រចនាសម្ព័ន្ធរាប់លេខ ក្បួនសរសេរជាពាក្យលើវិក្កយបត្រ និងការកំណត់ទម្រង់ប្រាក់រៀលតាមស្ដង់ដារធនាគារជាតិនៃកម្ពុជា។',
    },
    readTime: '6 min read',
    publishedAt: '2026-09-01',
    updatedAt: '2026-09-18',
    author: 'KhmerTools Editorial Team',
    category: 'khmer',
    tags: ['Khmer Numerals', 'Cambodian Riel', 'Currency', 'Invoice Writing', 'Cambodia'],
    relatedToolSlugs: ['khmer-number-converter', 'khmer-text-utilities'],
    sections: [
      {
        id: 'historical-roots',
        title: {
          en: 'Historical Origins: The Oldest Inscriptional Zero',
          km: 'ប្រភពដើមប្រវត្តិសាស្ត្រ៖ លេខសូន្យដំបូងគេក្នុងសិលាចារឹក',
        },
        content: {
          en: 'Khmer numerals hold a revered position in the history of mathematics worldwide. Archaeological inscriptions, notably Stele K. 127 discovered at Trapang Prei in Kratié Province dating back to 683 CE, contain what mathematicians and epigraphers recognize as the earliest recorded epigraphic zero in human civilization. The numerals from ០ to ៩ represent centuries of linguistic continuity that form the backbone of modern Cambodian commerce, administration, and cultural identity.',
          km: 'លេខខ្មែរមានប្រវត្តិសាស្ត្រយ៉ាងយូរអង្វែង និងជាទីកត់សម្គាល់ក្នុងប្រវត្តិគណិតវិទ្យាពិភពលោក។ យោងតាមសិលាចារឹក K. 127 រកឃើញនៅត្រពាំងព្រៃ ខេត្តក្រចេះ ចុះកាលបរិច្ឆេទឆ្នាំ ៦៨៣ នៃគ្រិស្តសករាជ បានបង្ហាញពីតួលេខសូន្យដំបូងគេបង្អស់លើពិភពលោក។ តួលេខពី ០ ដល់ ៩ តំណាងឱ្យអត្តសញ្ញាណជាតិ និងត្រូវបានប្រើប្រាស់យ៉ាងខ្ជាប់ខ្ជួនរហូតមកដល់បច្ចុប្បន្ន។',
        },
      },
      {
        id: 'numeral-mapping',
        title: {
          en: 'Arabic to Khmer Numeral Mapping & Phonetics',
          km: 'ការផ្គូផ្គងលេខអារ៉ាប់ទៅជាលេខខ្មែរ និងការបញ្ចេញសំឡេង',
        },
        content: {
          en: 'Every Western Arabic digit directly maps to an authentic Khmer Unicode glyph in the range U+17E0 through U+17E9:\n\n• 0 -> ០ (soun / សូន្យ)\n• 1 -> ១ (mouy / មួយ)\n• 2 -> ២ (pi / ពីរ)\n• 3 -> ៣ (bei / បី)\n• 4 -> ៤ (buon / បួន)\n• 5 -> ៥ (pram / ប្រាំ)\n• 6 -> ៦ (pram mouy / ប្រាំមួយ)\n• 7 -> ៧ (pram pi / ប្រាំពីរ)\n• 8 -> ៨ (pram bei / ប្រាំបី)\n• 9 -> ៩ (pram buon / ប្រាំបួន)\n\nNotice that Khmer counting operates on a biquinary (base-5 / base-10 hybrid) linguistic architecture, where numbers from 6 through 9 are literally formed by combining "5" with digits 1 through 4.',
          km: 'លេខអារ៉ាប់នីមួយៗត្រូវនឹងតួអក្សរយូនីកូដខ្មែរចាប់ពី U+17E0 ដល់ U+17E9៖ ០ (សូន្យ), ១ (មួយ), ២ (ពីរ), ៣ (បី), ៤ (បួន), ៥ (ប្រាំ), ៦ (ប្រាំមួយ), ៧ (ប្រាំពីរ), ៨ (ប្រាំបី), ៩ (ប្រាំបួន)។ ការរាប់លេខខ្មែរមានលក្ខណៈពិសេសដោយប្រើប្រព័ន្ធគោល ៥ បូកបន្ថែម (៥+១=៦, ៥+២=៧, ៥+៣=៨, ៥+៤=៩)។',
        },
      },
      {
        id: 'large-numbers',
        title: {
          en: 'Large Scales and Linguistic Grouping',
          km: 'ការរាប់លេខខ្ទង់ធំៗក្នុងភាសាខ្មែរ',
        },
        content: {
          en: 'In contrast to English which groups digits strictly in powers of thousands (thousand, million, billion), Cambodian utilizes unique historical unit markers for distinct multiples:\n\n• ដប់ (Dop) = 10\n• រយ (Roy) = 100\n• ពាន់ (Poan) = 1,000\n• ម៉ឺន (Meun) = 10,000\n• សែន (Saen) = 100,000\n• លាន (Lean) = 1,000,000\n• កោដិ (Kaot) = 10,000,000\n\nUnderstanding these scales is fundamental when generating legal contracts, accounting ledgers, and banking documentation across Cambodia.',
          km: 'ភាសាខ្មែរមានពាក្យសម្គាល់ខ្ទង់ច្បាស់លាស់៖ ដប់ (10), រយ (100), ពាន់ (1,000), ម៉ឺន (10,000), សែន (100,000), លាន (1,000,000), និងកោដិ (10,000,000)។ ការយល់ដឹងអំពីខ្ទង់ទាំងនេះមានសារៈសំខាន់ណាស់ក្នុងការធ្វើកិច្ចសន្យា ឯកសារគណនេយ្យ និងធនាគារ។',
        },
      },
      {
        id: 'riel-currency-rules',
        title: {
          en: 'Official Currency Formatting: The Cambodian Riel (KHR / ៛)',
          km: 'ក្បួនកំណត់ទម្រង់រូបិយវត្ថុជាតិ៖ ប្រាក់រៀលខ្មែរ (៛)',
        },
        content: {
          en: 'The National Bank of Cambodia (NBC) administers the Cambodian Riel, denoted by the Unicode currency symbol ៛ (U+17DB). Official bank checks, formal invoices, and tax declarations issued in Cambodia mandate written amounts spelled out in full Khmer words alongside numeric values. This eliminates fraud and prevents typographic ambiguity in legal dispute resolutions.',
          km: 'ធនាគារជាតិនៃកម្ពុជា (NBC) គ្រប់គ្រងរូបិយប័ណ្ណជាតិប្រាក់រៀល ដែលមានសញ្ញាសម្គាល់ ៛ (U+17DB)។ ក្នុងការចេញមូលប្បទានប័ត្រ (Cheque) វិក្កយបត្រផ្លូវការ និងលិខិតប្រកាសពន្ធ ច្បាប់តម្រូវឱ្យសរសេរចំនួនទឹកប្រាក់ជាពាក្យអក្សរខ្មែរឱ្យបានពេញលេញ ដើម្បីធានាសុពលភាពផ្លូវច្បាប់ និងការពារការក្លែងបន្លំ។',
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
      en: 'Explore the computational logic behind the Buddhist Era calendar, the 543/544-year Gregorian offset, Cambodian lunar-solar astronomical adjustments, and traditional religious holidays.',
      km: 'ស្វែងយល់ពីរបៀបគណនាឆ្នាំពុទ្ធសករាជ ការគណនាគម្លាត ៥៤៣ ឬ ៥៤៤ ឆ្នាំជាមួយគ្រិស្តសករាជ និងកាលបរិច្ឆេទបុណ្យប្រពៃណីជាតិសំខាន់ៗ។',
    },
    readTime: '5 min read',
    publishedAt: '2026-09-05',
    updatedAt: '2026-09-19',
    author: 'KhmerTools Editorial Team',
    category: 'khmer',
    tags: ['Buddhist Era', 'Calendar', 'B.E.', 'Khmer New Year', 'Astronomy', 'Cambodia'],
    relatedToolSlugs: ['khmer-date-converter', 'date-calculator'],
    sections: [
      {
        id: 'what-is-be',
        title: {
          en: 'What is the Buddhist Era (B.E.)?',
          km: 'តើអ្វីជាពុទ្ធសករាជ (ព.ស.)?',
        },
        content: {
          en: 'The Buddhist Era (B.E., or ពុទ្ធសករាជ "Putheak Sakaraj" in Khmer) is a traditional calendar epoch used extensively across Theravada Buddhist nations of Southeast Asia, including Cambodia, Thailand, Laos, and Myanmar. The era marks the year Gautama Buddha attained Parinirvana (passing away) at Kusinara.',
          km: 'ពុទ្ធសករាជ (ព.ស.) គឺជាប្រព័ន្ធកាលបរិច្ឆេទប្រពៃណីដែលត្រូវបានប្រើប្រាស់យ៉ាងទូលំទូលាយក្នុងបណ្តាប្រទេសកាន់ព្រះពុទ្ធសាសនាថេរវាទ រួមមានកម្ពុជា ថៃ ឡាវ និងភូមា។ ការរាប់ពុទ្ធសករាជចាប់ផ្តើមគិតតាំងពីឆ្នាំដែលព្រះសម្មាសម្ពុទ្ធទ្រង់យាងចូលបរិនិព្វាន។',
        },
      },
      {
        id: 'conversion-logic',
        title: {
          en: 'The Conversion Formula: 543 vs. 544 Years Offset',
          km: 'រូបមន្តគណនា៖ គម្លាត ៥៤៣ ឆ្នាំ និង ៥៤៤ ឆ្នាំ',
        },
        content: {
          en: 'In standard civil usage, the basic conversion between the Common Era (CE / AD) and Buddhist Era is straightforward:\n\n• Buddhist Era (B.E.) = Common Era (CE) + 543 or 544\n\nIn Cambodia, the Buddhist Era year advances not on January 1st, but rather on the Full Moon day of the lunar month of Visak (ពិសាខ - typically falling in May). Therefore:\n1. From January 1st until Visak Bochea: B.E. = CE + 543.\n2. After Visak Bochea until December 31st: B.E. = CE + 544.\nIn everyday civil and legal documents where solar dates are harmonized with civil calendars, a fixed standard of +543 or +544 is referenced based on official Royal Government circulars.',
          km: 'ជាទូទៅ គម្លាតរវាងគ្រិស្តសករាជ (គ.ស.) និងពុទ្ធសករាជ (ព.ស.) គឺ ៥៤៣ ឬ ៥៤៤ ឆ្នាំ។ នៅកម្ពុជា ឆ្នាំពុទ្ធសករាជផ្លាស់ប្តូរនៅថ្ងៃពេញបូណ៌មីខែពិសាខ (បុណ្យវិសាខបូជា) មិនមែនថ្ងៃទី ១ មករា នោះទេ។ ដូច្នេះ មុនថ្ងៃពិសាខបូជា ព.ស. = គ.ស. + ៥៤៣ ហើយក្រោយថ្ងៃពិសាខបូជា ព.ស. = គ.ស. + ៥៤៤។',
        },
      },
      {
        id: 'cultural-importance',
        title: {
          en: 'Traditional Lunar Festivals & Public Observances',
          km: 'ពិធីបុណ្យប្រពៃណី និងថ្ងៃឈប់សម្រាកសាធារណៈ',
        },
        content: {
          en: 'Cambodia celebrates essential cultural holidays according to the traditional lunar calendar:\n\n• Choul Chnam Thmey (Khmer New Year): Celebrated in mid-April (Maha Sangkran), transitioning to a new animal zodiac year (ជូត, ឆ្លូវ, ខាល...).\n• Pchum Ben (Ancestors Day): A 15-day commemoration culminating on the 15th day of the waning moon of Photrobot (ភទ្របទ).\n• Meak Bochea and Visak Bochea: Holy observances honoring landmark sermons and the Buddha\'s life milestones.\n• Water Festival (Bon Om Touk): Coinciding with the full moon of Kadeuk (កត្តិក), marking the reverse flow of the Tonle Sap river.',
          km: 'ពិធីបុណ្យសំខាន់ៗត្រូវបានប្រារព្ធឡើងតាមចន្ទគតិ រួមមាន ពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិ (ខែមេសា), បុណ្យភ្ជុំបិណ្ឌ (ខែភទ្របទ), វិសាខបូជា និងមាឃបូជា, និងព្រះរាជពិធីបុណ្យអុំទូក បណ្តែតប្រទីប និងសំពះព្រះខែ (ពេញបូណ៌មីខែកត្តិក)។',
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
      en: 'Learn how modern WebAssembly and JavaScript enable private, 100% in-browser utilities that guarantee zero data leakage, ideal for API keys, JSON payloads, and sensitive tokens.',
      km: 'ស្វែងយល់ពីរបៀបដែលបច្ចេកវិទ្យាទំនើបជួយការពារទិន្នន័យសម្ងាត់របស់អ្នក ដូចជា API Key, JSON payload, និង Token ដោយមិនចាំបាច់ផ្ញើទៅកាន់ម៉ាស៊ីនមេខាងក្រៅ។',
    },
    readTime: '7 min read',
    publishedAt: '2026-09-08',
    updatedAt: '2026-09-20',
    author: 'KhmerTools Technical Architecture',
    category: 'developer',
    tags: ['Security', 'Privacy', 'Client-Side', 'Developer Tools', 'Web Security'],
    relatedToolSlugs: ['json-formatter', 'jwt-decoder', 'uuid-generator', 'password-generator'],
    sections: [
      {
        id: 'server-risks',
        title: {
          en: 'The Unseen Vulnerabilities of Server-Side Converters',
          km: 'ហានិភ័យនៃគេហទំព័រដែលដំណើរការទិន្នន័យលើ Server',
        },
        content: {
          en: 'When developers paste JSON objects containing authentication headers, user records, or customer identifiers into online tools, many legacy websites transmit that raw text across HTTP request payloads to remote backend servers. If those servers log incoming requests, retain telemetry caches, or experience database breaches, proprietary credentials and sensitive company data become compromised without the user\'s awareness.',
          km: 'នៅពេលអ្នកអភិវឌ្ឍន៍ចម្លងកូដ JSON ដែលមាន Header សម្ងាត់ ឬទិន្នន័យអតិថិជនទៅកាន់គេហទំព័រដែលដំណើរការលើ Server ទិន្នន័យទាំងនោះអាចត្រូវបានរក្សាទុកក្នុង Server Log ឬប្រឈមនឹងការលួចទិន្នន័យ (Data Breach) ដោយមិនដឹងខ្លួន។',
        },
      },
      {
        id: 'browser-execution',
        title: {
          en: 'The In-Browser Zero-Knowledge Architecture',
          km: 'ស្ថាបត្យកម្មកុំព្យូទ័រលើ Browser ដោយមិនបញ្ជូនទិន្នន័យ (Zero-Knowledge)',
        },
        content: {
          en: 'KhmerTools is intentionally architected around an uncompromising client-side model:\n\n1. Zero Network Egress: Text transformations, JSON syntax parsers, base64 transformations, and cryptographic calculations execute entirely within the sandbox of your browser using local V8/JavaScript engines.\n2. Offline Capability: Once static assets are cached, you can disconnect your internet connection entirely and the tools continue operating without disruption.\n3. Cryptographic Randomness: Tools like the Password Generator and UUID Generator leverage Web Cryptography API (`crypto.getRandomValues()`), guaranteeing cryptographically secure entropy directly from your operating system kernel.',
          km: 'KhmerTools ត្រូវបានបង្កើតឡើងដោយឈរលើគោលការណ៍សុវត្ថិភាពដាច់ខាត៖ មិនបញ្ជូនទិន្នន័យទៅក្រៅ (Zero Network Egress), អាចប្រើប្រាស់បានទោះបីគ្មានអ៊ីនធឺណិត (Offline), និងប្រើប្រាស់ Web Cryptography API ផ្ទាល់ពីប្រព័ន្ធប្រតិបត្តិការសម្រាប់បង្កើតលេខកូដសម្ងាត់ និង UUID។',
        },
      },
      {
        id: 'audit-tips',
        title: {
          en: 'How to Verify Client-Side Privacy in Your Browser',
          km: 'របៀបត្រួតពិនិត្យសុវត្ថិភាពដោយខ្លួនឯងក្នុង Browser DevTools',
        },
        content: {
          en: 'You should never blindly trust any utility website. You can verify KhmerTools\' claims in less than thirty seconds:\n\n1. Open your browser Developer Tools (F12 or Ctrl+Shift+I).\n2. Navigate to the "Network" tab.\n3. Type or paste sensitive data into the JSON Formatter or Base64 tool and click format.\n4. Observe that zero XHR/Fetch network requests are emitted. All execution is instantaneous, local, and private.',
          km: 'អ្នកអាចផ្ទៀងផ្ទាត់សុវត្ថិភាពដោយខ្លួនឯងបានយ៉ាងងាយស្រួល៖ ចុច F12 បើក DevTools -> ចូលផ្ទាំង Network -> សាកល្បងបញ្ចូលទិន្នន័យក្នុងឧបករណ៍ណាមួយ។ អ្នកនឹងឃើញថាគ្មាន Network Request ណាមួយត្រូវបានបញ្ជូនចេញទៅក្រៅឡើយ។',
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
      en: 'A deep exploration of RFC 8259 specifications, syntax rules, formatting techniques, common parsing traps (trailing commas, single quotes), and robust debugging patterns.',
      km: 'ស្វែងយល់អំពីស្ដង់ដារ RFC 8259 ក្បួនវេយ្យាករណ៍ JSON កំហុសញឹកញាប់ដែលតែងតែកើតឡើង និងវិធីសាស្ត្រដោះស្រាយកូដឱ្យមានរបៀបរៀបរយ។',
    },
    readTime: '6 min read',
    publishedAt: '2026-09-10',
    updatedAt: '2026-09-21',
    author: 'KhmerTools Engineering',
    category: 'developer',
    tags: ['JSON', 'Web Development', 'RFC 8259', 'APIs', 'Data Formats'],
    relatedToolSlugs: ['json-formatter', 'base64-encoder-decoder', 'url-encoder-decoder'],
    sections: [
      {
        id: 'json-standards',
        title: {
          en: 'Understanding RFC 8259: The Universal Interchange Standard',
          km: 'ស្វែងយល់អំពីស្ដង់ដារអន្តរជាតិ RFC 8259',
        },
        content: {
          en: 'JavaScript Object Notation (JSON) was originally standardized under ECMA-404 and formally codified by the IETF as RFC 8259. Despite its name and roots in JavaScript literal syntax, JSON is completely language-independent. It serves as the ubiquitous backbone for modern RESTful APIs, GraphQL payloads, microservices communication, configuration files (package.json, tsconfig.json), and NoSQL document datastores (MongoDB, CouchDB).',
          km: 'JSON គឺជាទម្រង់ទិន្នន័យស្តង់ដារអន្តរជាតិ (RFC 8259) ដែលត្រូវប្រើប្រាស់យ៉ាងទូលំទូលាយបំផុតក្នុងការផ្លាស់ប្តូរទិន្នន័យរវាងប្រព័ន្ធផ្សេងៗ ដូចជា REST API, Microservices និងឯកសារកំណត់រចនាសម្ព័ន្ធកម្មវិធី។',
        },
      },
      {
        id: 'common-errors',
        title: {
          en: 'The Top 4 Syntax Traps that Break JSON Parsers',
          km: 'កំហុសធំៗ ៤ យ៉ាងដែលតែងតែធ្វើឱ្យ JSON គាំង Error',
        },
        content: {
          en: 'Unlike JavaScript code where syntactical leniency is permitted, strict JSON parsers will fail immediately if these four rules are violated:\n\n1. Trailing Commas: Adding a comma after the final key-value pair or array element (e.g. `{"id": 1,}`) is illegal in RFC 8259.\n2. Single Quotes: Keys and string values MUST be wrapped in double quotes (`"key": "value"`). Single quotes (`\'key\': \'value\'`) are invalid.\n3. Unquoted Keys: Every property identifier in an object must be surrounded by double quotes.\n4. Circular References: Objects referencing themselves cannot be serialized to JSON without custom replacer functions.',
          km: 'កំហុសទូទៅរួមមាន៖ ១. មានសញ្ញាក្បៀសនៅចុងក្រោយបង្អស់ (Trailing comma), ២. ប្រើសញ្ញាសម្រង់ទោល (Single quote) ជំនួសឱ្យសញ្ញាសម្រង់ភ្លោះ (Double quote), ៣. ភ្លេចដាក់សញ្ញាសម្រង់លើឈ្មោះ Key, និង ៤. Circular references ក្នុង Object។',
        },
      },
      {
        id: 'optimization',
        title: {
          en: 'Pretty-Printing vs. Minification in Production',
          km: 'ភាពខុសគ្នារវាងការរៀបចំកូដឱ្យស្អាត (Format) និងការបង្រួម (Minify)',
        },
        content: {
          en: 'During development, pretty-printed JSON with 2-space or 4-space indentation provides immense cognitive relief, allowing software engineers to quickly inspect nested hierarchies, detect missing arrays, and audit responses. In production network transport, however, minifying JSON strips all whitespace, newlines, and unnecessary indentation, reducing payload bytes by up to 30-40% across high-throughput endpoints.',
          km: 'ពេលកំពុងសរសេរកូដ ការរៀបចំចន្លោះបន្ទាត់ (Indent 2 ឬ 4 spaces) ជួយឱ្យងាយស្រួលអាន និងត្រួតពិនិត្យ។ ប៉ុន្តែពេលបញ្ជូនទិន្នន័យលើប្រព័ន្ធជាក់ស្តែង ការបង្រួមកូដ (Minify) ដោយលុបចន្លោះទំនេរ ជួយកាត់បន្ថយទំហំទិន្នន័យបានពី ៣០% ទៅ ៤០% ធ្វើឱ្យកម្មវិធីដំណើរការកាន់តែលឿន។',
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
      en: 'Master the mathematical foundations behind reducing balance amortization, flat interest rates, Cambodian banking regulations, and effective APR comparison.',
      km: 'ស្វែងយល់លម្អិតអំពីរូបមន្តគណនាកម្ចី ការប្រាក់ថយចុះ ការប្រាក់ថេរ និងច្បាប់កំណត់របស់ធនាគារជាតិនៃកម្ពុជា។',
    },
    readTime: '8 min read',
    publishedAt: '2026-09-15',
    updatedAt: '2026-10-10',
    author: 'KhmerTools Financial Engineering',
    category: 'general',
    tags: ['Loan Calculator', 'Amortization', 'Banking', 'Interest Rates', 'Finance', 'Cambodia'],
    relatedToolSlugs: ['loan-calculator', 'percentage-calculator'],
    sections: [
      {
        id: 'amortization-basics',
        title: {
          en: 'Understanding Loan Amortization: Principal vs. Interest Breakdown',
          km: 'ស្វែងយល់អំពីការរំលស់ប្រាក់កម្ចី៖ ការបែងចែកប្រាក់ដើម និងការប្រាក់',
        },
        content: {
          en: 'Amortization represents the scheduled repayment of a loan through regular installments over time. In a standard amortized loan, every periodic installment is split into two components: interest charges and principal reduction.\n\nDuring the early phase of a loan term, the remaining balance is at its highest, meaning the overwhelming portion of your monthly payment goes toward satisfying accrued interest. As the principal is progressively paid down, interest charges diminish, and an increasingly larger share of each subsequent payment is applied directly against the outstanding debt balance.',
          km: 'ការរំលស់ប្រាក់កម្ចី (Amortization) គឺជាដំណើរការនៃការសងបំណុលតាមដំណាក់កាលទៀងទាត់។ ការទូទាត់នីមួយៗរួមបញ្ចូលទាំងការប្រាក់ និងប្រាក់ដើម។',
        },
      },
      {
        id: 'flat-vs-reducing',
        title: {
          en: 'Reducing Balance vs. Flat Rate: The Crucial Difference in Cambodian Borrowing',
          km: 'ភាពខុសគ្នារវាងការប្រាក់ថយចុះ (Reducing) និងការប្រាក់ថេរ (Flat Rate)',
        },
        content: {
          en: 'Borrowers in Southeast Asia and Cambodia frequently encounter two fundamentally different methods of calculating interest:\n\n1. Reducing Balance Method (Declining Balance): Interest is calculated solely on the remaining unpaid principal at each compounding cycle. As you repay principal, your monthly interest cost drops correspondingly. This is the mandatory standard enforced by the National Bank of Cambodia (NBC) for commercial banks and microfinance institutions (MFIs).\n\n2. Flat Rate Method: Interest is calculated against the original borrowed principal across the entire tenure, regardless of how much principal has already been repaid. A nominal 10% flat rate loan actually translates to an effective annual percentage rate (APR) of roughly 18% to 19% on a reducing basis—nearly double the advertised number.',
          km: 'ការប្រាក់ថយចុះ (Reducing Balance) គិតការប្រាក់តែលើប្រាក់ដើមដែលនៅសល់ប៉ុណ្ណោះ ដែលជាស្តង់ដារតម្រូវដោយធនាគារជាតិនៃកម្ពុជា។ ចំណែកការប្រាក់ថេរ (Flat Rate) គិតការប្រាក់លើប្រាក់ដើមដំបូងរហូតដល់ចប់កិច្ចសន្យា។',
        },
      },
      {
        id: 'monthly-payment-formula',
        title: {
          en: 'The Standard Amortization Formula Explained Step-by-Step',
          km: 'រូបមន្តគណនាការទូទាត់ប្រចាំខែជាស្តង់ដារ',
        },
        content: {
          en: 'The universal mathematical formula for calculating a fixed monthly payment (PMT) on a fully amortized loan is:\n\nPMT = P * [r(1 + r)^n] / [(1 + r)^n - 1]\n\nWhere:\n• P = Initial Principal loan amount (e.g., $10,000 USD or 40,000,000 KHR)\n• r = Periodic interest rate (annual interest rate divided by 12 months)\n• n = Total number of monthly payment periods (e.g., a 5-year loan = 60 periods)\n\nKhmerTools\' Loan Calculator implements this exact formula with double-precision IEEE 754 arithmetic, generating accurate full monthly amortization schedules with principal/interest breakdowns down to the cent.',
          km: 'រូបមន្តគណនា PMT = P * [r(1 + r)^n] / [(1 + r)^n - 1] ត្រូវបានប្រើប្រាស់ជាសកលក្នុងវិស័យធនាគារ ដើម្បីគណនាការទូទាត់ប្រចាំខែឱ្យស្មើគ្នា។',
        },
      },
      {
        id: 'prepayment-and-early-payoff',
        title: {
          en: 'How Extra Principal Payments Reduce Total Lifetime Interest',
          km: 'ផលប្រយោជន៍នៃការសងប្រាក់ដើមបន្ថែមមុនកាលកំណត់',
        },
        content: {
          en: 'Because interest on reducing balance loans accrues daily or monthly against the active balance, paying even a small extra lump sum directly toward principal delivers massive cumulative savings. By immediately shrinking the balance upon which future interest is calculated, you both shorten the effective loan duration and avoid thousands of dollars in lifetime financing fees.',
          km: 'ការសងប្រាក់ដើមបន្ថែមជួយកាត់បន្ថយទំហំបំណុលដែលត្រូវគិតការប្រាក់ ធ្វើឱ្យអ្នករួចបំណុលលឿនជាងមុន និងសន្សំប្រាក់បានយ៉ាងច្រើន។',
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
      en: 'Learn how modern screens render light through sRGB gamuts, understand 24-bit hexadecimal math, master HSL cylinder projections, and design accessible WCAG color palettes.',
      km: 'ស្វែងយល់អំពីទ្រឹស្ដីពណ៌ឌីជីថល កូដ HEX 24-bit ប្រព័ន្ធ HSL និងស្តង់ដារភាពងាយស្រួលមើល WCAG សម្រាប់គេហទំព័រ។',
    },
    readTime: '7 min read',
    publishedAt: '2026-09-18',
    updatedAt: '2026-10-11',
    author: 'KhmerTools Web Architecture',
    category: 'developer',
    tags: ['Color Theory', 'HEX', 'RGB', 'HSL', 'OKLCH', 'CSS', 'Web Development'],
    relatedToolSlugs: ['color-converter', 'json-formatter'],
    sections: [
      {
        id: 'additive-color-theory',
        title: {
          en: 'Additive Color Theory: How RGB Pixels Form Digital Color',
          km: 'ទ្រឹស្ដីពន្លឺបូក (Additive Color)៖ របៀបដែលអេក្រង់បង្ហាញពណ៌',
        },
        content: {
          en: 'Unlike physical paints which use subtractive color mixing (CMYK), computer displays emit photon wavelengths using the additive RGB model. Each physical pixel on an OLED or LCD monitor consists of three tiny subpixels: Red, Green, and Blue.\n\nWhen all three subpixels emit at zero intensity (0, 0, 0), the screen appears pitch black. When all three emit at peak intensity (255, 255, 255 in 8-bit depth), our eyes perceive pure white light. By varying the electrical excitation across 256 gradations per channel (2^8 = 256), a monitor produces 256 * 256 * 256 = 16,777,216 distinct color combinations—known as 24-bit TrueColor.',
          km: 'អេក្រង់កុំព្យូទ័រ និងទូរស័ព្ទប្រើប្រាស់ប្រព័ន្ធពន្លឺបូក RGB (ក្រហម បៃតង ខៀវ) ដោយកម្រិតនីមួយៗមានពី ០ ដល់ ២៥៥ បង្កើតបានជា ១៦.៧ លានពណ៌ផ្សេងគ្នា។',
        },
      },
      {
        id: 'hex-arithmetic',
        title: {
          en: 'Decoding Hexadecimal Color Notation: From 8-Bit Channels to Alpha Transparency',
          km: 'របៀបគណនាកូដពណ៌ Hexadecimal (HEX)',
        },
        content: {
          en: 'Hexadecimal color strings (#RRGGBB) are simply base-16 representations of three 8-bit integers:\n\n• Digits range from 0 to 9 followed by A (10) through F (15).\n• One byte (0–255 in decimal) corresponds to exactly two hex characters: 00 = 0, 7F = 127, FF = 255.\n• For example, #4F46E5 represents Red: 0x4F (79), Green: 0x46 (70), Blue: 0xE5 (229)—the signature indigo hue of KhmerTools.\n• Modern CSS also supports an optional 8-character hex format (#RRGGBBAA), where the final two digits encode opacity (alpha channel from 00 for 0% to FF for 100%).',
          km: 'កូដពណ៌ HEX (#RRGGBB) គឺជាទម្រង់គោល ១៦ ដែលតំណាងឱ្យកម្រិតពណ៌ក្រហម បៃតង និងខៀវ។ កូដ ៨ ខ្ទង់ (#RRGGBBAA) បន្ថែមនូវកម្រិតថ្លា (Opacity)។',
        },
      },
      {
        id: 'hsl-intuitive-space',
        title: {
          en: 'Why HSL & HSLuv Are Superior for Human-Centric UI Design',
          km: 'អត្ថប្រយោជន៍នៃប្រព័ន្ធពណ៌ HSL ក្នុងការរចនា UI',
        },
        content: {
          en: 'While RGB and HEX match hardware reality, they are unintuitive for designers. If you need a darker shade of #3B82F6, which channel do you modify? HSL solves this by projecting the RGB cube into a cylindrical coordinate space:\n\n1. Hue (0° to 360°): The pure pigment position on the color wheel (0° = Red, 120° = Green, 240° = Blue).\n2. Saturation (0% to 100%): The vibrancy of the color, ranging from grayscale to vivid saturation.\n3. Lightness (0% to 100%): The illumination, from pure black (0%) to pure white (100%).\n\nAdjusting brightness in HSL merely requires tweaking the Lightness percentage, making theme generation and hover states effortless in modern CSS.',
          km: 'HSL (Hue, Saturation, Lightness) ជួយឱ្យអ្នករចនាគេហទំព័រងាយស្រួលកំណត់ពណ៌ ស្រមោល និងពន្លឺបានរហ័សជាងការប្រើ RGB ឬ HEX។',
        },
      },
      {
        id: 'wcag-accessibility',
        title: {
          en: 'Contrast Ratios & WCAG 2.2 AA/AAA Accessibility Guidelines',
          km: 'ស្តង់ដារកម្រិតកម្រិតពណ៌ច្បាស់ WCAG សម្រាប់អ្នកប្រើប្រាស់ទូទៅ',
        },
        content: {
          en: 'Digital accessibility mandates that text must have sufficient contrast against background surfaces to remain readable for visually impaired users. Under the World Wide Web Consortium (W3C) Web Content Accessibility Guidelines (WCAG 2.2):\n\n• Level AA requires a contrast ratio of at least 4.5:1 for normal body text and 3:1 for large text (18pt+ or 14pt bold).\n• Level AAA requires an enhanced contrast ratio of at least 7:1 for normal text.\n\nAlways test color pairings with our Color Converter to verify compliance before deploying production design tokens.',
          km: 'ស្តង់ដារ WCAG តម្រូវឱ្យអក្សរ និងផ្ទៃខាងក្រោយមានកម្រិត Contrast យ៉ាងតិច 4.5:1 ដើម្បីធានាថាអ្នកប្រើប្រាស់គ្រប់រូបអាចអានបានយ៉ាងច្បាស់។',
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
      en: 'Understand the mathematical matrix geometry of 2D barcodes, Reed-Solomon burst error correction algorithms, and how EMVCo and KHQR power national payment networks.',
      km: 'ស្វែងយល់អំពីរចនាសម្ព័ន្ធ QR Code ក្បួនកែសម្រួលទិន្នន័យពេលខូចខាត (Error Correction) និងស្ដង់ដារទូទាត់ប្រាក់ជាតិ KHQR របស់ធនាគារជាតិនៃកម្ពុជា។',
    },
    readTime: '8 min read',
    publishedAt: '2026-09-22',
    updatedAt: '2026-10-12',
    author: 'KhmerTools Technical Architecture',
    category: 'developer',
    tags: ['QR Code', 'Reed-Solomon', 'KHQR', 'EMVCo', 'Digital Payments', 'Cambodia', 'Data Encoding'],
    relatedToolSlugs: ['qr-code-generator', 'url-encoder-decoder', 'base64-encoder-decoder'],
    sections: [
      {
        id: 'matrix-architecture',
        title: {
          en: 'Anatomy of a QR Code: Finder Patterns, Timing Patterns & Alignment Grids',
          km: 'កាយវិភាគនៃ QR Code៖ ចំណុចសម្គាល់ទិសដៅ និងក្រឡាទិន្នន័យ',
        },
        content: {
          en: 'Invented in 1994 by Masahiro Hara at Denso Wave, the Quick Response (QR) code is a 2-dimensional optical matrix designed for high-speed scanning from any angle. Every QR symbol comprises specialized structural elements:\n\n1. Position Detection Patterns (Finder Patterns): The three distinctive concentric square targets in the corners allow scanners to establish 360° orientation and tilt angle.\n2. Timing Patterns: Alternating black and white modules connecting the finder squares that identify coordinate grid scales.\n3. Alignment Patterns: Smaller internal squares placed across larger versions to compensate for curved surfaces or perspective distortion.\n4. Format and Version Information: Encodes the active error correction level and mask pattern applied to prevent optical dead zones.',
          km: 'QR Code ត្រូវបានបង្កើតឡើងក្នុងឆ្នាំ ១៩៩៤ ដោយក្រុមហ៊ុន Denso Wave។ វាមានចំណុចសម្គាល់ធំៗ ៣ នៅជ្រុងដើម្បីកំណត់ទិសដៅស្កេនបាន ៣៦០ ដឺក្រេយ៉ាងរហ័ស។',
        },
      },
      {
        id: 'reed-solomon-math',
        title: {
          en: 'Fault-Tolerant Error Correction: The Reed-Solomon Polynomial Algorithm',
          km: 'ក្បួនដោះស្រាយ Reed-Solomon៖ សមត្ថភាពស្កេនបានទោះបី QR Code ដាច់រហែក',
        },
        content: {
          en: 'One of the defining triumphs of QR technology is its ability to be scanned even when up to 30% of the symbol is obscured, dirty, or torn. This resilience is powered by Reed-Solomon cyclic error correction coding operating over Galois Fields (GF(2^8)):\n\n• Level L (Low): Restores up to 7% of lost data.\n• Level M (Medium - Default): Restores up to 15% of damaged bytes; standard for URLs.\n• Level Q (Quartile): Restores up to 25% of damaged bytes.\n• Level H (High): Restores up to 30% of lost payload; mandatory when embedding corporate logos into the center of the QR matrix.\n\nKhmerTools\' QR Code Generator allows users to configure error correction levels dynamically depending on whether the graphic will be displayed on pristine screens or printed on outdoor merchandise.',
          km: 'បច្ចេកវិទ្យា Reed-Solomon អនុញ្ញាតឱ្យ QR Code អាចស្កេនបាន ទោះបីខូចខាតរហូតដល់ ៣០% (កម្រិត Level H)។ នេះជាមូលហេតុដែលយើងអាចដាក់ Logo នៅចំកណ្តាលបានដោយមិនប៉ះពាល់ដល់ការស្កេន។',
        },
      },
      {
        id: 'encoding-modes',
        title: {
          en: 'Data Optimization: Numeric, Alphanumeric, Byte, and Kanji Modes',
          km: 'របៀបបម្លែងទិន្នន័យ (Encoding Modes) ដើម្បីសន្សំទំហំក្រឡា',
        },
        content: {
          en: 'To minimize symbol density and maximize scan distance, QR encoders inspect input payloads and choose the most compact bit packing mode:\n\n• Numeric Mode: Encodes digits (0–9) efficiently by packing 3 digits into 10 bits.\n• Alphanumeric Mode: Packs 45 characters (uppercase letters, numbers, symbols) by encoding 2 characters into 11 bits.\n• Byte Mode (8-bit): Handles arbitrary binary data, UTF-8 strings, and URLs with 8 bits per character.\n• Kanji Mode: Compresses Shift JIS double-byte characters into 13 bits each.',
          km: 'ក្បួន Encoding ជ្រើសរើសទម្រង់ដែលសន្សំសំចៃបំផុត (Numeric, Alphanumeric, Byte) ដើម្បីឱ្យក្រឡា QR Code មានទំហំធំល្មម ងាយស្រួលស្កេនពីចម្ងាយ។',
        },
      },
      {
        id: 'emvco-khqr-integration',
        title: {
          en: 'Standardized Financial Payloads: The Architecture Behind EMVCo and KHQR',
          km: 'ស្ដង់ដារទូទាត់ប្រាក់ EMVCo និងប្រព័ន្ធ KHQR របស់កម្ពុជា',
        },
        content: {
          en: 'In Cambodia, the National Bank of Cambodia spearheaded the KHQR standard under the Bakong interbank settlement network. KHQR strictly adheres to international EMVCo QR Code Specifications for Payment Systems:\n\n• EMV payloads use Tag-Length-Value (TLV) syntax (e.g., Tag 00 "Format Indicator", Tag 54 "Transaction Amount", Tag 53 "Currency Code 116 for KHR / 840 for USD").\n• Every financial QR string ends with Tag 63 containing a 16-bit Cyclic Redundancy Check (CRC-16/CCITT-FALSE) checksum. If even a single character in the account number or amount is corrupted during scan, the banking app rejects the payment before funds can be transferred.\n\nUnderstanding these underlying data structures ensures fintech developers build interoperable, secure payment experiences across Southeast Asia.',
          km: 'ប្រព័ន្ធ KHQR របស់កម្ពុជា ក្រោមប្រព័ន្ធបាគង គោរពតាមស្តង់ដារអន្តរជាតិ EMVCo ដោយប្រើប្រព័ន្ធ Tag-Length-Value (TLV) និងមានកូដផ្ទៀងផ្ទាត់ CRC-16 ការពារការច្រឡំគណនី ឬចំនួនទឹកប្រាក់។',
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
      en: 'An in-depth engineering breakdown of the National Bank of Cambodia KHQR format, EMVCo TLV payload structures, CRC-16 checksums, and merchant integration best practices.',
      km: 'ស្វែងយល់លម្អិតអំពីរចនាសម្ព័ន្ធបច្ចេកទេស KHQR របស់ធនាគារជាតិនៃកម្ពុជា រចនាសម្ព័ន្ធ EMVCo TLV ក្បួនគណនា CRC-16 និងការអនុវត្តល្អបំផុតសម្រាប់អាជីវកម្ម។',
    },
    readTime: '8 min read',
    publishedAt: '2026-10-15',
    updatedAt: '2026-11-20',
    author: 'KhmerTools Editorial Team',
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
          en: 'KHQR is the universal QR code standard developed by the National Bank of Cambodia (NBC) to unify merchant payments across all Cambodian commercial banks, microfinance institutions (MFIs), and payment service providers. Powered by Bakong hyperledger blockchain technology, KHQR eliminates merchant confusion by replacing proprietary payment stands with a single interoperable QR code.\n\nWhether a customer uses ABA Bank, Wing, ACLEDA, Canadia, or TrueMoney, scanning a standard KHQR automatically executes cross-institution settlement in real-time, denominated in either Cambodian Riel (KHR) or US Dollars (USD).',
          km: 'KHQR គឺជាស្ដង់ដារកូដ QR រួមដែលបង្កើតឡើងដោយធនាគារជាតិនៃកម្ពុជា ដើម្បីបង្រួបបង្រួមការទូទាត់ប្រាក់នៅកម្ពុជា។ ដំណើរការលើប្រព័ន្ធបាគង KHQR អនុញ្ញាតឱ្យអតិថិជនស្កេនទូទាត់ឆ្លងធនាគារបានយ៉ាងងាយស្រួល មិនថាប្រើ ABA, Wing, ACLEDA ឬធនាគារផ្សេងទៀតឡើយ។',
        },
      },
      {
        id: 'tlv-data-structure',
        title: {
          en: '2. Tag-Length-Value (TLV) Architecture in EMVCo QR Codes',
          km: '២. រចនាសម្ព័ន្ធទិន្នន័យ Tag-Length-Value (TLV) តាមស្ដង់ដារ EMVCo',
        },
        content: {
          en: 'KHQR strings follow the international EMVCo QR Code Specification for Payment Systems. The data is encoded as contiguous Tag-Length-Value (TLV) blocks:\n\n• Tag (2 digits): Identifies the data element (e.g., Tag "00" represents Payload Format Indicator).\n• Length (2 digits): Indicates the character count of the payload value (e.g., "02" means 2 characters follow).\n• Value (variable): The actual configuration string.\n\nKey mandatory tags in KHQR include:\n- Tag 00: Payload Format Indicator (Fixed value "01")\n- Tag 01: Point of Initiation Method ("11" for Static QR, "12" for Dynamic QR with fixed amount)\n- Tag 29–30: Merchant Account Information (Bakong Account ID, Merchant ID, Acquirer Bank code)\n- Tag 53: Transaction Currency ("116" for KHR, "840" for USD according to ISO 4217)\n- Tag 54: Transaction Amount (Present in dynamic invoices, omitted in generic merchant tips)\n- Tag 58: Country Code ("KH")\n- Tag 59: Merchant Name\n- Tag 60: Merchant City (e.g., "Phnom Penh")\n- Tag 63: CRC-16 Checksum (Always 4 hexadecimal characters).',
          km: 'ទិន្នន័យ KHQR ប្រើទម្រង់ Tag-Length-Value (TLV) ដែលមានស្លាកលេខ ២ ខ្ទង់ ប្រវែងទិន្នន័យ ២ ខ្ទង់ និងតម្លៃទិន្នន័យ។ ឧទាហរណ៍ Tag 53 កំណត់រូបិយប័ណ្ណ (116 សម្រាប់រៀល 840 សម្រាប់ដុល្លារ) Tag 58 កំណត់ប្រទេស (KH) និង Tag 63 ផ្ទុកកូដឆែកកំហុស CRC-16។',
        },
      },
      {
        id: 'crc16-checksum-validation',
        title: {
          en: '3. Mathematical Integrity: CRC-16/CCITT-FALSE Checksum',
          km: '៣. សុវត្ថិភាពទិន្នន័យ៖ ក្បួនគណនាឆែកកំហុស CRC-16/CCITT-FALSE',
        },
        content: {
          en: 'To guarantee that scratched stickers, poor camera lighting, or network truncation never leads to funds being routed to an erroneous account, every KHQR payload concludes with Tag 63:\n\nFormat: "6304" followed by 4 hexadecimal digits (e.g., "6304ABCD").\n\nThe calculation algorithm uses polynomial 0x1021 with an initial value of 0xFFFF. Before computing the checksum, the string includes all characters up to and including "6304". Once the CRC is calculated, the resulting hex bytes are appended to finalize the QR payload. Any single bit-flip causes the checksum test to fail, instantly warning the payer before authorizing bank transactions.',
          km: 'ដើម្បីធានាថាកូដ QR មិនត្រូវកែប្រែដោយចេតនា ឬស្កេនខុសដោយសារពន្លឺមិនគ្រប់គ្រាន់ រាល់ KHQR ទាំងអស់ត្រូវបានការពារដោយកូដ CRC-16 (Polynomial 0x1021) នៅចុងបញ្ចប់។ បើទោះជាខុសតួអក្សរតែមួយក៏កម្មវិធីធនាគារនឹងបដិសេធភ្លាមៗ។',
        },
      },
      {
        id: 'static-vs-dynamic-best-practices',
        title: {
          en: '4. Static vs Dynamic QR Codes for Cambodian Merchants',
          km: '៤. ភាពខុសគ្នារវាង Static QR និង Dynamic QR សម្រាប់អាជីវកម្ម',
        },
        content: {
          en: 'When deploying QR payment systems in Cambodia, businesses choose between two primary implementations:\n\n• Static KHQR (Sticker at checkout): Contains merchant ID and currency, but no transaction amount. The customer must manually type the exact price into their mobile banking app. Ideal for small retail shops, cafes, and tuk-tuk drivers.\n• Dynamic KHQR (POS & E-commerce checkout): Generated programmatically per order by integrating point-of-sale software. It contains the exact order total and invoice number. Customers simply scan and tap confirm without typing amounts, eliminating manual cashier overpayment or underpayment errors.',
          km: 'Static QR គឺជាស្លាកដែលបិទនៅបញ្ជរទូទាត់ ដែលអតិថិជនត្រូវវាយបញ្ចូលចំនួនទឹកប្រាក់ដោយខ្លួនឯង។ ចំណែក Dynamic QR គឺបង្កើតឡើងដោយស្វ័យប្រវត្តិតាមវិក្កយបត្រនីមួយៗលើអេក្រង់ POS ឬវេបសាយ ដែលមានចំនួនទឹកប្រាក់រួចជាស្រេច ជួយការពារការវាយច្រឡំ។',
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
      en: 'A comprehensive engineering guide on Web Content Accessibility Guidelines (WCAG 2.1), relative luminance mathematics, minimum contrast ratios (AA vs AAA), and accessible palette design.',
      km: 'ស្វែងយល់ស៊ីជម្រៅអំពីស្តង់ដារភាពងាយស្រួល WCAG 2.1 ក្បួនគណនាកម្រិតកុងត្រាសពន្លឺរវាងអក្សរ និងផ្ទៃខាងក្រោយ និងការរចនាពណ៌ប្រកបដោយបរិយាបន្ន។',
    },
    readTime: '7 min read',
    publishedAt: '2026-10-18',
    updatedAt: '2026-11-20',
    author: 'KhmerTools Editorial Team',
    category: 'developer',
    tags: ['WCAG', 'Accessibility', 'Color Contrast', 'UX Design', 'CSS', 'Frontend'],
    relatedToolSlugs: ['color-converter'],
    sections: [
      {
        id: 'why-accessibility-matters',
        title: {
          en: '1. Why Color Contrast Accessibility is Essential for Every Digital Product',
          km: '១. ហេតុអ្វីបានជាកម្រិតកុងត្រាសពណ៌សំខាន់សម្រាប់ផលិតផលឌីជីថល?',
        },
        content: {
          en: 'Over 2.2 billion people worldwide live with visual impairments, including partial sight, low contrast sensitivity, age-related vision deterioration, and color vision deficiency (color blindness such as deuteranopia and protanopia). Furthermore, situational visual impairments affect every user—such as viewing a smartphone in bright tropical sunlight or operating a device on low brightness mode.\n\nEnsuring high text-to-background contrast ensures that your content remains legible, legible, and legally compliant with modern international accessibility laws such as the US Section 508 and European Accessibility Act (EAA).',
          km: 'មនុស្សជាង ២.២ ពាន់លាននាក់លើពិភពលោកមានបញ្ហាគំហើញ ដូចជាភ្នែកខ្សោយ ឬពិការភាពពណ៌។ លើសពីនេះ អ្នកប្រើប្រាស់ទូទៅក៏ជួបការលំបាកក្នុងការមើលអេក្រង់ទូរស័ព្ទពេលថ្ងៃក្តៅផងដែរ។ ការធានាកម្រិតកុងត្រាសពណ៌ជួយឱ្យអក្សរងាយស្រួលអានសម្រាប់មនុស្សគ្រប់គ្នា។',
        },
      },
      {
        id: 'wcag-conformance-levels',
        title: {
          en: '2. Understanding WCAG 2.1 Conformance Levels: AA vs AAA',
          km: '២. ការយល់ដឹងអំពីកម្រិតស្តង់ដារ WCAG 2.1៖ AA និង AAA',
        },
        content: {
          en: 'The W3C Web Content Accessibility Guidelines define strict numeric contrast ratios calculated from the relative luminance of the foreground and background colors:\n\n• Level AA (Minimum Industry Standard):\n  - Normal text (< 18pt regular or < 14pt bold): Minimum contrast ratio of 4.5:1.\n  - Large text (≥ 18pt regular or ≥ 14pt bold): Minimum contrast ratio of 3.0:1.\n  - UI components & graphical objects (icons, borders, focus rings): Minimum contrast ratio of 3.0:1.\n\n• Level AAA (Enhanced Accessibility Standard):\n  - Normal text: Minimum contrast ratio of 7.0:1.\n  - Large text: Minimum contrast ratio of 4.5:1.\n\nOur KhmerTools Color Converter automatically calculates these ratios in real-time, giving instant pass/fail feedback for both AA and AAA tiers.',
          km: 'ស្តង់ដារ W3C កំណត់កម្រិតកុងត្រាសអប្បបរមា៖ កម្រិត AA ទាមទារកម្រិត 4.5:1 សម្រាប់អក្សរទូទៅ និង 3.0:1 សម្រាប់អក្សរធំ។ ចំណែកកម្រិត AAA ទាមទារកម្រិតខ្ពស់រហូតដល់ 7.0:1 សម្រាប់អក្សរទូទៅ។',
        },
      },
      {
        id: 'relative-luminance-formula',
        title: {
          en: '3. The Mathematical Formula Behind Relative Luminance',
          km: '៣. រូបមន្តគណិតវិទ្យាគណនាកម្រិតពន្លឺ (Relative Luminance)',
        },
        content: {
          en: 'Relative luminance (L) is defined as the relative brightness of any point in a colorspace, normalized to 0 for absolute black and 1 for absolute white. According to sRGB standards:\n\nFirst, non-linear 8-bit RGB components (0–255) are converted to linear color space:\nIf C_sRGB <= 0.04045, C_linear = C_sRGB / 12.92\nElse, C_linear = ((C_sRGB + 0.055) / 1.055) ^ 2.4\n\nThen, relative luminance is calculated using human perceptual eye sensitivity weightings:\nL = 0.2126 * R_linear + 0.7152 * G_linear + 0.0722 * B_linear\n\nNotice that human eyes perceive green light far brighter than red and blue light. Finally, contrast ratio is calculated as:\nContrast Ratio = (L1 + 0.05) / (L2 + 0.05), where L1 is the lighter color and L2 is the darker color.',
          km: 'កម្រិតពន្លឺ L ត្រូវគណនាដោយផ្អែកលើការយល់ឃើញរបស់ភ្នែកមនុស្ស ដោយពន្លឺពណ៌បៃតងមានឥទ្ធិពលខ្លាំងជាងគេ (៧១.៥%) បន្ទាប់មកពណ៌ក្រហម (២១.២%) និងពណ៌ខៀវ (៧.២%)។ រូបមន្តកុងត្រាសចុងក្រោយគឺ (L1 + 0.05) / (L2 + 0.05)។',
        },
      },
      {
        id: 'accessible-palette-tips',
        title: {
          en: '4. Practical Tips for Building Dark and Light Mode Palettes',
          km: '៤. គន្លឹះជាក់ស្តែងក្នុងការជ្រើសរើសពណ៌សម្រាប់ Dark Mode និង Light Mode',
        },
        content: {
          en: 'When engineering UI systems with Tailwind CSS or CSS variables, avoid pure black (#000000) on pure white (#FFFFFF), as extreme contrast can induce eye fatigue and haloing for dyslexic users. Instead:\n\n• Use rich slate/zinc dark backgrounds (e.g., #0F172A or #1E293B) paired with off-white typography (#F8FAFC).\n• Test all button states (hover, focus, disabled, active) for independent contrast compliance.\n• Never rely solely on color to communicate state—always pair error and success colors with explicit icons and descriptive text labels.',
          km: 'ជៀសវាងការប្រើផ្ទៃខ្មៅដិតពេក (#000000) ជាមួយអក្សរសសុទ្ធ (#FFFFFF) ព្រោះវាអាចបណ្តាលឱ្យចាំងភ្នែក។ គួរប្តូរមកប្រើផ្ទៃពណ៌ Slate/Zinc ជំនួសវិញ និងកុំប្រើតែពណ៌មួយមុខដើម្បីបង្ហាញដំណឹង (ត្រូវមានរូបតំណាង Icon អមជាមួយជានិច្ច)។',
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
      en: 'A detailed reference guide on Cambodian General Department of Taxation (GDT) salary progressive tax brackets, tax credits for dependents, and loan interest calculation methods.',
      km: 'ស្វែងយល់លម្អិតអំពីកាំពន្ធលើប្រាក់បៀវត្សតាមអត្រាកើនតាមថ្នាក់ នៃអគ្គនាយកដ្ឋានពន្ធដារ (GDT) ប្រាក់បន្ទុកគ្រួសារ និងក្បួនគណនាការប្រាក់កម្ចី។',
    },
    readTime: '8 min read',
    publishedAt: '2026-10-22',
    updatedAt: '2026-11-20',
    author: 'KhmerTools Editorial Team',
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
          en: 'Under the Law on Taxation governed by the General Department of Taxation (GDT) under the Ministry of Economy and Finance, employers operating in Cambodia must withhold Tax on Salary from each monthly employee payment.\n\nTax on Salary applies on a progressive rate scale ranging from 0% to 20% on taxable salary. Resident individuals are taxed on both Cambodian-source and foreign-source salary, whereas non-residents are subject to a flat 20% withholding tax on Cambodian-source compensation.',
          km: 'យោងតាមច្បាប់ស្តីពីសារពើពន្ធនៃអគ្គនាយកដ្ឋានពន្ធដារ (GDT) និយោជកនៅកម្ពុជាមានកាតព្វកិច្ចកាត់ទុកពន្ធលើប្រាក់បៀវត្សប្រចាំខែរបស់និយោជិត តាមអត្រាកើនតាមថ្នាក់ពី ០% ទៅ ២០% ចំពោះនិវាសនជន។',
        },
      },
      {
        id: 'progressive-tax-brackets',
        title: {
          en: '2. Official Progressive Tax Brackets for Resident Employees',
          km: '២. កាំពន្ធលើប្រាក់បៀវត្សប្រចាំខែតាមអត្រាកើនតាមថ្នាក់',
        },
        content: {
          en: 'The monthly taxable salary thresholds (denominated in Cambodian Riel) are structured into five progressive tax brackets:\n\n• Bracket 1 (0%): From 0 to 1,500,000 KHR (Tax amount: 0 KHR)\n• Bracket 2 (5%): From 1,500,001 to 2,000,000 KHR (Effective rate on excess above 1.5M KHR)\n• Bracket 3 (10%): From 2,000,001 to 8,500,000 KHR\n• Bracket 4 (15%): From 8,500,001 to 12,500,000 KHR\n• Bracket 5 (20%): Over 12,500,000 KHR\n\nBefore applying the tax brackets, employees are entitled to statutory family relief deductions (150,000 KHR per dependent child and non-working housewife spouse per month).',
          km: 'កាំពន្ធប្រចាំខែគិតជាប្រាក់រៀលចែកជា ៥ ថ្នាក់៖ ពី ០ ដល់ ១,៥០០,០០០ រៀល (អត្រា ០%), ពី ១,៥០០,០០១ ដល់ ២,០០០,០០០ រៀល (អត្រា ៥%), ពី ២,០០០,០០១ ដល់ ៨,៥០០,០០០ រៀល (អត្រា ១០%), ពី ៨,៥០០,០០១ ដល់ ១២,៥០០,០០០ រៀល (អត្រា ១៥%) និងលើសពី ១២,៥០០,០០០ រៀល (អត្រា ២០%)។ បន្ទុកគ្រួសារត្រូវបានកាត់បន្ថយ ១៥០,០០០ រៀល ក្នុងម្នាក់ជារៀងរាល់ខែ។',
        },
      },
      {
        id: 'simple-vs-reducing-balance-loan',
        title: {
          en: '3. Financial Mathematics: Flat Interest vs Reducing Balance Loans',
          km: '៣. គណិតវិទ្យាហិរញ្ញវត្ថុ៖ ការប្រាក់ថេរ (Flat) និងការប្រាក់ថយចុះ (Reducing)',
        },
        content: {
          en: 'When borrowing from Cambodian commercial banks or microfinance institutions, understanding interest calculation mechanisms is critical to avoid paying hidden finance costs:\n\n• Flat Interest Rate (Simple Interest): Interest is calculated throughout the entire loan tenure on the original principal balance, regardless of how much capital has already been reimbursed. This results in an effective interest rate (EIR) roughly 1.8x higher than the nominal stated rate.\n• Reducing Balance (Amortizing Annuity): Monthly interest is computed strictly on the remaining outstanding principal. As you repay capital each month, the interest portion of your payment decreases while the capital portion increases.\n\nOur KhmerTools Loan Calculator implements the standard annuity amortization formula: M = P * [r(1+r)^n] / [(1+r)^n - 1], generating a transparent repayment schedule.',
          km: 'ការប្រាក់ថេរ (Flat) គិតការប្រាក់លើប្រាក់ដើមដំបូងរហូតដល់ផុតកិច្ចសន្យា ដែលធ្វើឱ្យអត្រាការប្រាក់ជាក់ស្តែងខ្ពស់ជាងអត្រាប្រកាសជិត ២ ដង។ ចំណែកការប្រាក់ថយ (Reducing) គិតតែលើប្រាក់ដើមដែលនៅសល់ប៉ុណ្ណោះ ជួយសន្សំការប្រាក់បានច្រើនជាង។',
        },
      },
      {
        id: 'tax-compliance-best-practices',
        title: {
          en: '4. Record Keeping and Currency Conversion Rules (GDT Exchange Rates)',
          km: '៤. ក្បួនបម្លែងរូបិយប័ណ្ណតាមអត្រាប្តូរប្រាក់ផ្លូវការរបស់អគ្គនាយកដ្ឋានពន្ធដារ',
        },
        content: {
          en: 'While many salaries in Cambodia are negotiated in US Dollars (USD), tax filings must be declared exclusively in Cambodian Riel (KHR). For monthly salary declarations submitted via the GDT e-Filing system by the 25th of each following month, enterprises must use the official daily exchange rate published by the National Bank of Cambodia on the 15th of the tax period month.\n\nFailing to use official NBC exchange rates or failing to register employees under the National Social Security Fund (NSSF) can result in administrative fines and interest penalties.',
          km: 'ទោះបីជាប្រាក់ខែបើកជាដុល្លារក៏ដោយ ការប្រកាសពន្ធត្រូវគិតជាប្រាក់រៀល ដោយប្រើអត្រាប្តូរប្រាក់ផ្លូវការរបស់ធនាគារជាតិនៃកម្ពុជា នៅថ្ងៃទី ១៥ នៃខែនីមួយៗ តាមប្រព័ន្ធ GDT e-Filing ត្រឹមថ្ងៃទី ២៥ នៃខែបន្ទាប់។',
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
      en: 'A deep architectural dive into binary-to-text encoding algorithms, RFC 4648 Base64 bit-shifting, RFC 3986 URI percent-encoding, and their roles in modern web APIs.',
      km: 'ស្វែងយល់លម្អិតអំពីក្បួនបម្លែងទិន្នន័យពី Binary ទៅជា Text ស្តង់ដារ Base64 តាម RFC 4648 ការបម្លែង URL Percent-Encoding តាម RFC 3986 និងការប្រើប្រាស់ក្នុង Web API។',
    },
    readTime: '7 min read',
    publishedAt: '2026-10-25',
    updatedAt: '2026-11-20',
    author: 'KhmerTools Editorial Team',
    category: 'developer',
    tags: ['Base64', 'URL Encoding', 'Hexadecimal', 'Web Development', 'RFC 4648', 'APIs'],
    relatedToolSlugs: ['base64-tool', 'url-encoder'],
    sections: [
      {
        id: 'why-encoding-is-not-encryption',
        title: {
          en: '1. Encoding vs Encryption vs Hashing: Clearing the Confusion',
          km: '១. ភាពខុសគ្នារវាង Encoding, Encryption និង Hashing',
        },
        content: {
          en: 'Developers frequently confuse these three distinct data transformation concepts:\n\n• Encoding (e.g., Base64, URL Percent-Encoding): Transforms data into a different format using a publicly known standard so it can be safely transmitted across systems without corruption. It provides ZERO secrecy or confidentiality and can be decoded instantly without a password.\n• Encryption (e.g., AES-256, RSA): Transforms data into unreadable ciphertext specifically to protect confidentiality. It requires a private mathematical key to decrypt.\n• Hashing (e.g., SHA-256): A one-way mathematical function that converts arbitrary data into a fixed-length string. It cannot be reversed back to original plaintext.\n\nUnderstanding this distinction prevents severe security vulnerabilities like storing passwords encoded in Base64.',
          km: 'Encoding គ្រាន់តែជាការបម្លែងទម្រង់ទិន្នន័យឱ្យស្រួលបញ្ជូនតាមបណ្តាញប៉ុណ្ណោះ មិនមែនជាការការពារសុវត្ថិភាពទិន្នន័យឡើយ នរណាក៏អាច Decode បានវិញដែរ។ ចំណែក Encryption ទាមទារកូនសោសម្ងាត់ដើម្បីមើលបាន ហើយ Hashing គឺជាក្បួនមួយផ្លូវដែលមិនអាចបកក្រោយបានឡើយ។',
        },
      },
      {
        id: 'base64-mathematical-mechanics',
        title: {
          en: '2. The Bit-Shifting Mechanics of Base64 (RFC 4648)',
          km: '២. ក្បួនគណនា Bit-Shifting នៃស្តង់ដារ Base64 (RFC 4648)',
        },
        content: {
          en: 'Base64 takes binary data (8-bit bytes) and represents it using 64 ASCII characters: A–Z (26), a–z (26), 0–9 (10), plus "+" and "/".\n\nHow the transformation works:\n1. Three 8-bit bytes (3 × 8 = 24 bits) are grouped together.\n2. The 24 bits are split into four 6-bit chunks (4 × 6 = 24 bits).\n3. Each 6-bit chunk (values 0–63) maps directly to one character in the Base64 alphabet table.\n\nIf the total byte length is not divisible by 3, padding characters ("=") are appended at the end. Because 3 bytes become 4 characters, Base64 encoding increases data size by approximately 33%.',
          km: 'Base64 យកទិន្នន័យ 3 Bytes (24 Bits) បំបែកជា 4 ចំណែក (ចំណែកនីមួយៗមាន 6 Bits) ហើយបម្លែងទៅជាតួអក្សរ ASCII ចំនួន ៦៤ តួ (A-Z, a-z, 0-9, +, /)។ ដោយសារហេតុនេះ ទំហំទិន្នន័យនឹងកើនឡើងប្រមាណ ៣៣% បន្ទាប់ពី Encode រួច។',
        },
      },
      {
        id: 'url-percent-encoding-rfc-3986',
        title: {
          en: '3. URL Percent-Encoding and Query Parameter Safety (RFC 3986)',
          km: '៣. ស្តង់ដារ URL Percent-Encoding សម្រាប់ការបញ្ជូនទិន្នន័យតាម Web (RFC 3986)',
        },
        content: {
          en: 'Uniform Resource Identifiers (URIs) are restricted to a small subset of ASCII characters. Any character outside this range—including spaces, Khmer Unicode script, and reserved URL delimiters like "&", "=", and "?"—must be percent-encoded.\n\nIn percent-encoding:\n• A character is converted to its UTF-8 byte representation.\n• Each byte is written as a percent sign ("%") followed by two hexadecimal digits.\n\nFor example, the Khmer word "ខ្មែរ" encodes into "%E1%9E%81%E1%9E%D2%E1%9E%98%E1%97%82%E1%9E%9A". Our KhmerTools URL Encoder handles multi-byte Unicode strings with full compliance to RFC 3986 standards.',
          km: 'តួអក្សរពិសេស ចន្លោះទំនេរ (Space) និងអក្សរខ្មែរ មិនអាចដាក់ផ្ទាល់លើតំណភ្ជាប់ URL បានឡើយ។ ពួកវាត្រូវបម្លែងជាទម្រង់ Percent-Encoding (ឧទាហរណ៍ ពាក្យ "ខ្មែរ" បម្លែងទៅជាកូដ UTF-8 Hex ដែលមានសញ្ញា % នៅពីមុខ) ដើម្បីការពារកំហុសក្នុងការបើកគេហទំព័រ។',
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
      en: 'A technical exploration of the Khmer Unicode block (U+1780 to U+17FF), OpenType HarfBuzz shaping engines, consonant cluster stacking (ជើង), and zero-width spaces in modern web design.',
      km: 'ស្វែងយល់លម្អិតអំពីប្លុកយូនីកូដខ្មែរ (U+1780 ដល់ U+17FF) ដំណើរការតម្រៀបជើងអក្សររបស់ HarfBuzz OpenType និងការប្រើប្រាស់ Zero-Width Space លើគេហទំព័រ។',
    },
    readTime: '8 min read',
    publishedAt: '2026-10-28',
    updatedAt: '2026-11-20',
    author: 'KhmerTools Editorial Team',
    category: 'khmer',
    tags: ['Khmer Unicode', 'Typography', 'OpenType', 'HarfBuzz', 'Fonts', 'CSS'],
    relatedToolSlugs: ['khmer-text-utilities', 'khmer-number-converter'],
    sections: [
      {
        id: 'unicode-standard-history',
        title: {
          en: '1. History and Structure of the Khmer Unicode Standard (ISO 10646)',
          km: '១. ប្រវត្តិ និងរចនាសម្ព័ន្ធនៃស្តង់ដារយូនីកូដខ្មែរ (ISO 10646)',
        },
        content: {
          en: 'Before the adoption of the standardized Khmer Unicode block in Unicode 3.0 (1999), Cambodian digital typing relied on chaotic legacy ASCII font hacks (such as Limon, ABC, and K冗) that hijacked Latin glyphs. This made search, copy-pasting, and translation impossible.\n\nThe standardized Khmer Unicode range spans from U+1780 through U+17FF:\n• Consonants (ព្យញ្ជនៈ): 33 letters from ក (U+1780) to អ (U+17A2)\n• Independent Vowels (ស្រៈពេញតួ): From ឣ to ឭ\n• Dependent Vowels (ស្រៈនិស្ស័យ): Combining diacritic marks from ា to ៅ\n• Coeng Sign (ជើង): U+17D2 (Subscript consonant indicator)\n• Numerals (លេខ): ០ to ៩ (U+17E0 to U+17E9)\n• Punctuation: Khan (។), Bariyosan (៕), Lekhto (ៗ).',
          km: 'មុនពេលមានយូនីកូដ ការវាយអត្ថបទខ្មែរពឹងផ្អែកលើពុម្ពអក្សរចាស់ៗដូចជា Limon ដែលធ្វើឱ្យមិនអាច Search ឬបកប្រែបានឡើយ។ យូនីកូដខ្មែរ (U+1780 ដល់ U+17FF) បានកំណត់លេខកូដអន្តរជាតិត្រឹមត្រូវសម្រាប់ព្យញ្ជនៈ ស្រៈ ជើងអក្សរ លេខ និងសញ្ញាវណ្ណយុត្តិខ្មែរទាំងអស់។',
        },
      },
      {
        id: 'opentype-shaping-engine',
        title: {
          en: '2. How OpenType Shaping Engines (HarfBuzz & DirectWrite) Render Khmer',
          km: '២. ដំណើរការតម្រៀបស្រៈ និងជើងអក្សររបស់ម៉ាស៊ីន OpenType (HarfBuzz)',
        },
        content: {
          en: 'Unlike Latin scripts where characters are rendered sequentially from left to right, Khmer is an abugida script with complex non-linear typography:\n\n• Consonant Stacking: When the invisible Coeng character (U+17D2) precedes a consonant, the rendering engine dynamically swaps the glyph to its subscript footer (e.g., ក + ្ + ត = ក្ត).\n• Vowel Reordering: In typed order, the vowel ស្រៈអេ (U+17C1) is typed AFTER the consonant (e.g., ក + េ), but the OpenType shaping engine (HarfBuzz on Linux/Android/macOS, DirectWrite on Windows) physically shifts the glyph to the LEFT of the consonant on screen (គេ).\n• Multi-Level Glyphs: Khmer words can stack up to four vertical layers (Top diacritic + Consonant + First Subscript + Second Subscript). Modern web typography requires fonts like Kantumruy Pro and Battambang that feature comprehensive GPOS/GSUB lookup tables.',
          km: 'អក្សរខ្មែរមិនមែនដើរពីឆ្វេងទៅស្តាំត្រង់ៗនោះទេ។ ពេលវាយ ស្រៈអេ ត្រូវវាយក្រោយព្យញ្ជនៈ ប៉ុន្តែម៉ាស៊ីន Rendering នឹងរុញរូបរាងស្រៈទៅនៅខាងមុខវិញ។ ចំណែកសញ្ញាជើង (U+17D2) នឹងបម្លែងព្យញ្ជនៈបន្ទាប់ឱ្យទៅជាជើងនៅខាងក្រោម។',
        },
      },
      {
        id: 'zero-width-space-line-breaking',
        title: {
          en: '3. Zero-Width Space (ZWSP) and Automatic Word Segmentation',
          km: '៣. សារៈសំខាន់នៃ Zero-Width Space (ZWSP) ក្នុងការចុះបន្ទាត់អត្ថបទខ្មែរ',
        },
        content: {
          en: 'Khmer text does not use visible whitespace between words; spaces are reserved exclusively to separate phrases and sentences. Because web browsers break lines at spaces, displaying unsegmented Khmer text often results in words being broken in the middle of syllables, destroying legibility.\n\nTo solve this, developers insert the invisible Zero-Width Space character (ZWSP, U+200B) between words. Modern CSS also supports "word-break: break-word" and browser natural language segmentation dictionaries, ensuring clean wrap behavior across mobile screen widths.',
          km: 'ភាសាខ្មែរមិនមានដកឃ្លារវាងពាក្យនោះទេ។ ដើម្បីកុំឱ្យ Browser កាត់ក្បាលកាត់កន្ទុយពាក្យពេលចុះបន្ទាត់ អ្នកសរសេរគេហទំព័រត្រូវប្រើតួអក្សរមើលមិនឃើញ Zero-Width Space (U+200B) នៅចន្លោះពាក្យនីមួយៗ ឬប្រើ CSS កំណត់ក្បួន break-word ឱ្យបានត្រឹមត្រូវ។',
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
      en: 'An engineering overview of SHA-256, MD5, collision resistance, RFC 4122 Universally Unique Identifiers (UUID v4), and cryptographically secure pseudorandom number generators (CSPRNG).',
      km: 'ស្វែងយល់លម្អិតអំពីក្បួន Hash ដូចជា SHA-256 និង MD5 ភាពធន់នឹងការជាន់គ្នា (Collisions) ស្តង់ដារ UUID v4 តាម RFC 4122 និងការបង្កើតលេខចៃដន្យប្រកបដោយសុវត្ថិភាព។',
    },
    readTime: '7 min read',
    publishedAt: '2026-11-01',
    updatedAt: '2026-11-20',
    author: 'KhmerTools Editorial Team',
    category: 'developer',
    tags: ['Cryptography', 'UUID', 'SHA-256', 'Hashing', 'Security', 'RFC 4122'],
    relatedToolSlugs: ['uuid-generator', 'json-formatter'],
    sections: [
      {
        id: 'what-is-cryptographic-hash',
        title: {
          en: '1. Fundamentals of Cryptographic Hash Functions',
          km: '១. មូលដ្ឋានគ្រឹះនៃមុខងារ Cryptographic Hash',
        },
        content: {
          en: 'A cryptographic hash function takes arbitrary-length input data and maps it deterministically to a fixed-size byte array. A secure cryptographic hash must satisfy three mathematical properties:\n\n• Pre-image Resistance (One-Way): Given a hash value h, it is computationally infeasible to find input m such that hash(m) = h.\n• Second Pre-image Resistance (Weak Collision Resistance): Given input m1, it is infeasible to find a distinct input m2 such that hash(m1) = hash(m2).\n• Collision Resistance (Strong Collision Resistance): It is infeasible to find any two arbitrary distinct inputs m1 and m2 that produce the identical hash output.\n\nWhile legacy algorithms like MD5 and SHA-1 have suffered collision attacks and should never be used for password hashing, SHA-256 remains the global industry standard for integrity verification, Git commits, and blockchain transactions.',
          km: 'មុខងារ Hash យកទិន្នន័យទំហំណាក៏ដោយ បម្លែងទៅជាកូដប្រវែងថេរ។ ក្បួន Hash ដែលមានសុវត្ថិភាពត្រូវតែជាក្បួនមួយផ្លូវ (មិនអាចបកទៅវិញបាន) និងមិនអាចរកឃើញទិន្នន័យពីរផ្សេងគ្នាដែលមានកូដ Hash ដូចគ្នាឡើយ។ SHA-256 គឺជាស្តង់ដារសុវត្ថិភាពអន្តរជាតិដែលត្រូវបានប្រើប្រាស់ទូទាំងពិភពលោក។',
        },
      },
      {
        id: 'uuid-v4-anatomy',
        title: {
          en: '2. The Internal Anatomy of RFC 4122 UUID Version 4',
          km: '២. រចនាសម្ព័ន្ធខាងក្នុងនៃលេខសម្គាល់ UUID v4 តាមស្តង់ដារ RFC 4122',
        },
        content: {
          en: 'A Universally Unique Identifier (UUID) is a 128-bit value formatted as 32 hexadecimal digits separated by hyphens into five groups: 8-4-4-4-12 (e.g., "123e4567-e89b-12d3-a456-426614174000").\n\nIn Version 4 (Randomly Generated UUID):\n• Out of 128 total bits, 122 bits are purely random entropy.\n• 4 bits specify the Version: The first digit of the third group is fixed to "4" (e.g., "4xxx").\n• 2 bits specify the Variant: The first digit of the fourth group is fixed to 8, 9, A, or B (defining the standard RFC 4122 Leach-Salz variant).\n\nThe total number of possible UUID v4 combinations is 2^122 (approx. 5.3 × 10^36). To have a 50% probability of a single collision, one would need to generate 1 billion UUIDs every second for roughly 85 years.',
          km: 'UUID v4 គឺជាលេខសម្គាល់ ១២៨ ប៊ីត ដែលមានរូបរាងជា ៣២ តួអក្សរ Hex បែងចែកជា ៥ ក្រុម។ វាមាន ១២២ ប៊ីតជាទិន្នន័យចៃដន្យសុទ្ធសាធ។ ចំនួនលទ្ធភាពសរុបគឺ ២^១២២ ដែលស្មើនឹង 5.3 x 10^36 ធ្វើឱ្យឱកាសជាន់គ្នានៃលេខសម្គាល់គឺស្ទើរតែស្មើនឹងសូន្យ។',
        },
      },
      {
        id: 'csprng-browser-security',
        title: {
          en: '3. Browser Cryptography: Math.random() vs crypto.getRandomValues()',
          km: '៣. សុវត្ថិភាពក្នុង Browser៖ ភាពខុសគ្នារវាង Math.random() និង crypto.getRandomValues()',
        },
        content: {
          en: 'Many rookie developers mistakenly generate UUIDs or security tokens using JavaScript\'s built-in "Math.random()". However, "Math.random()" is a pseudo-random number generator (PRNG) typically based on the xorshift128+ algorithm, which is entirely predictable after observing a few outputs.\n\nFor secure UUIDs and cryptographic keys, web applications MUST utilize the Web Cryptography API: "window.crypto.getRandomValues()". This interface draws entropy directly from the underlying operating system kernel (such as /dev/urandom on Unix or CryptGenRandom on Windows), ensuring cryptographically secure, unpredictable values.',
          km: 'ការបង្កើតលេខសម្គាល់សម្ងាត់មិនត្រូវប្រើ Math.random() ឡើយ ព្រោះវាជាក្បួនដែលគេអាចទាយដឹងជាមុនបាន។ ផ្ទុយទៅវិញ ត្រូវតែប្រើ Web Crypto API "crypto.getRandomValues()" ដែលទាញយកភាពចៃដន្យពីប្រព័ន្ធប្រតិបត្តិការផ្ទាល់ (OS Kernel) ធានាសុវត្ថិភាព ១០០%។',
        },
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
