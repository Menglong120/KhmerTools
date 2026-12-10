'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { TOOLS, CATEGORIES, ToolCategory } from '@/lib/tools-registry';
import { GUIDES } from '@/lib/guides-data';
import { SITE_URL } from '@/lib/site-config';
import { ToolCard } from '@/components/common/ToolCard';
import { ToolIcon } from '@/components/common/ToolIcon';
import { FAQSection } from '@/components/common/FAQSection';
import { AdSlot } from '@/components/layout/AdSlot';
import {
  Search,
  Sparkles,
  Zap,
  ShieldCheck,
  Globe2,
  BookOpen,
  ArrowRight,
  Wrench,
  Layers,
} from 'lucide-react';

export function HomePageClient() {
  const { locale, setIsSearchOpen, t } = useApp();

  const khmerTools = TOOLS.filter((tool) => tool.category === 'khmer');
  const otherTools = TOOLS.filter((tool) => tool.category !== 'khmer');

  const featuredGuides = GUIDES.filter((guide) => guide.category === 'khmer');

  const homeFaqs = [
    {
      question: {
        en: 'What is KhmerTools and what utilities are available?',
        km: 'តើ KhmerTools គឺជាអ្វី ហើយមានឧបករណ៍អ្វីខ្លះដែលអាចប្រើបាន?',
      },
      answer: {
        en: 'KhmerTools is a free site for work that is specific to Cambodia. You can spell Riel and dollar amounts in Khmer words for cheques and invoices, convert a Gregorian date to the Cambodian Buddhist Era (the year changes after Visak Bochea, not on 1 January), count Khmer text and remove zero-width spaces, and repair Khmer Unicode order. Everyday calculators (loan, age, percentage, BMI, dates) and a smaller set of browser-only developer utilities are included.',
        km: 'KhmerTools ជាគេហទំព័រឥតគិតថ្លៃសម្រាប់ការងារដែលពិសេសសម្រាប់កម្ពុជា។ អ្នកអាចសរសេរចំនួនប្រាក់រៀល និងដុល្លារជាអក្សរខ្មែរសម្រាប់សែក និងវិក្កយបត្រ បម្លែងថ្ងៃខែគ្រិស្តសករាជទៅពុទ្ធសករាជ (ឆ្នាំប្តូរក្រោយវិសាខបូជា មិនមែនថ្ងៃទី ១ មករា) រាប់អត្ថបទខ្មែរ និងលុបចន្លោះមើលមិនឃើញ ព្រមទាំងជួសជុលលំដាប់យូនីកូដ។ មានម៉ាស៊ីនគិតកម្ចី អាយុ ភាគរយ BMI និងថ្ងៃខែ ហើយមានឧបករណ៍អ្នកសរសេរកម្មវិធីមួយចំនួនដែលដំណើរការក្នុងកម្មវិធីរុករក។',
      },
    },
    {
      question: {
        en: 'Are calculations and inputs private on KhmerTools?',
        km: 'តើការគណនា និងទិន្នន័យដែលបញ្ចូលក្នុង KhmerTools មានសុវត្ថិភាពឯកជនភាពដែរឬទេ?',
      },
      answer: {
        en: 'Yes, absolutely 100%. All computations, conversions, data formatting, and QR/image generations run purely inside your web browser using client-side JavaScript and the Web Crypto API. No numbers, financial inputs, JSON payloads, or text strings are ever stored, logged, or uploaded to our servers.',
        km: 'បាទ/ចាស មានសុវត្ថិភាព ១០០%។ រាល់ការគណនា ការបម្លែងទិន្នន័យ និងការបង្កើតរូបភាព QR Code ដំណើរការលើ Browser របស់អ្នកផ្ទាល់ ដោយមិនមានការបញ្ជូន ឬកត់ត្រាទិន្នន័យរបស់អ្នកលើ Server ឡើយ។',
      },
    },
    {
      question: {
        en: 'Does the Khmer Number Converter follow standard Khmer spelling?',
        km: 'តើឧបករណ៍បម្លែងលេខខ្មែរប្រើអក្ខរាវិរុទ្ធខ្មែរស្តង់ដារដែរឬទេ?',
      },
      answer: {
        en: 'The converter spells numbers using conventional Khmer reading and the Unicode Khmer numeral range. It is a helpful reference, but for legal or financial documents you should confirm the exact wording required by the receiving bank or institution.',
        km: 'ឧបករណ៍បម្លែងលេខ និងទម្រង់ប្រាក់រៀល អានលេខតាមបែបខ្មែរជាទូទៅ និងប្រើតួអក្សរក្នុងតំបន់យូនីកូដខ្មែរ។ វាជាឯកសារយោងមានប្រយោជន៍ ប៉ុន្តែសម្រាប់ឯកសារផ្លូវច្បាប់ ឬហិរញ្ញវត្ថុ គួរផ្ទៀងផ្ទាត់ទម្រង់ជាមួយធនាគារ ឬស្ថាប័នទទួល។',
      },
    },
    {
      question: {
        en: 'Can I use KhmerTools offline and on mobile devices?',
        km: 'តើខ្ញុំអាចប្រើ KhmerTools លើទូរស័ព្ទដៃបានដែរឬទេ?',
      },
      answer: {
        en: 'Yes. KhmerTools is fully responsive and optimized for mobile smartphones, tablets, laptops, and desktop displays. Once loaded, client-side tools run smoothly with zero latency even on slower network connections.',
        km: 'បាទ/ចាស បានយ៉ាងងាយស្រួល។ KhmerTools ត្រូវបានរចនាឡើងឱ្យដំណើរការយ៉ាងរលូនលើទូរស័ព្ទដៃ ថេប្លេត និងកុំព្យូទ័រ ដោយមិនទាមទារការដំឡើងកម្មវិធីបន្ថែមឡើយ។',
      },
    },
  ];

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'KhmerTools',
        alternateName: ['KhmerTools 🇰🇭'],
        description:
          'Cambodian writing tools for Khmer numerals, Riel amounts in words, Buddhist Era dates, and Khmer Unicode, plus everyday calculators that stay in the browser.',
        inLanguage: ['km', 'en'],
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'KhmerTools',
        url: SITE_URL,
        logo: `${SITE_URL}/images.png`,
      },
    ],
  };

  return (
    <div className="space-y-16 py-4 sm:py-8">
      {/* Search Engine Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto space-y-6 pt-6 sm:pt-12">
        {/* Glow Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shadow-xs">
          <span className="text-base">🇰🇭</span>
          <span>{locale === 'km' ? 'ការសរសេរខ្មែរ កាលបរិច្ឆេទ និងម៉ាស៊ីនគិតលេខ' : 'Khmer writing, dates & calculators for Cambodia'}</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          {locale === 'km' ? (
            <>
              ឧបករណ៍រហ័ស សាមញ្ញ និងមានប្រយោជន៍ <br />
              <span className="bg-linear-to-r from-indigo-600 via-blue-600 to-amber-500 bg-clip-text text-transparent">
                សម្រាប់កម្ពុជា & អ្នកអភិវឌ្ឍន៍
              </span>
            </>
          ) : (
            <>
              Khmer writing, Buddhist Era dates, <br />
              <span className="bg-linear-to-r from-indigo-600 via-blue-600 to-amber-500 bg-clip-text text-transparent">
                and everyday tools for Cambodia
              </span>
            </>
          )}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {locale === 'km'
            ? 'សរសេរចំនួនប្រាក់រៀលជាអក្សរខ្មែរ បម្លែងឆ្នាំពុទ្ធសករាជតាមវិសាខបូជា និងជួសជុលអក្សរខ្មែរដែលខូចលំដាប់។ ការគណនាធ្វើនៅក្នុងកម្មវិធីរុករក គ្មានការផ្ញើអត្ថបទទៅម៉ាស៊ីនមេ។'
            : 'Write Riel amounts in Khmer words, convert dates to the Cambodian Buddhist Era, and repair broken Khmer Unicode. Calculations stay in your browser.'}
        </p>
        <p lang={locale === 'km' ? 'en' : 'km'} className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {locale === 'km'
            ? 'Write Riel amounts in Khmer words, convert dates to the Cambodian Buddhist Era, and repair broken Khmer Unicode.'
            : 'សរសេរចំនួនប្រាក់រៀលជាអក្សរខ្មែរ បម្លែងឆ្នាំពុទ្ធសករាជតាមវិសាខបូជា និងជួសជុលអក្សរខ្មែរដែលខូចលំដាប់។'}
        </p>

        {/* Big Search Trigger */}
        <div className="pt-2 max-w-xl mx-auto">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="w-full flex items-center justify-between px-5 py-4 bg-white dark:bg-slate-900 border-2 border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-500 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 text-left group cursor-pointer"
          >
            <div className="flex items-center gap-3 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200">
              <Search className="w-5 h-5 text-indigo-500" />
              <span className="text-sm sm:text-base">{t.searchPlaceholder}</span>
            </div>
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono font-semibold text-slate-500 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
              Ctrl + K
            </kbd>
          </button>
        </div>

        {/* Quick Tag Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs pt-2">
          <span className="text-slate-400 font-medium">
            {locale === 'km' ? 'ពេញនិយម៖' : 'Popular:'}
          </span>
          {[
            { label: locale === 'km' ? 'លេខខ្មែរ និងប្រាក់រៀល' : 'Khmer numbers & Riel', slug: 'khmer-number-converter' },
            { label: locale === 'km' ? 'ពុទ្ធសករាជ' : 'Buddhist Era date', slug: 'khmer-date-converter' },
            { label: locale === 'km' ? 'អត្ថបទ និង ZWSP' : 'Khmer text & ZWSP', slug: 'khmer-text-utilities' },
            { label: locale === 'km' ? 'ជួសជុលយូនីកូដ' : 'Unicode fixer', slug: 'khmer-unicode-sorter' },
            { label: locale === 'km' ? 'គិតកម្ចី' : 'Loan calculator', slug: 'loan-calculator' },
            { label: locale === 'km' ? 'ពន្ធលើប្រាក់បៀវត្ស' : 'Salary tax guide', slug: 'guides/salary-tax-and-withholding-tax-calculation-cambodia' },
          ].map((chip) => (
            <Link
              key={chip.slug}
              href={chip.slug.startsWith('guides/') ? `/${chip.slug}` : `/tools/${chip.slug}`}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition-colors"
            >
              {chip.label}
            </Link>
          ))}
        </div>
      </section>

      <section id="main-tools" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/tools/khmer-number-converter"
          className="group rounded-2xl p-6 sm:p-7 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>{locale === 'km' ? 'ឧបករណ៍សម្រាប់កម្ពុជា' : 'For Cambodia'}</span>
              </span>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                {locale === 'km' ? 'បើកប្រើប្រាស់ →' : 'Open tool →'}
              </span>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform text-indigo-600 dark:text-indigo-400">
                <span className="text-2xl">៛</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {locale === 'km' ? 'បម្លែងលេខខ្មែរ និងសរសេរជាអក្សរ' : 'Khmer numerals and spelled amounts'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {locale === 'km'
                    ? 'បម្លែង 0–9 ទៅ ០–៩ ហើយសរសេរចំនួនជាពាក្យសម្រាប់សែក និងវិក្កយបត្រ។ ឧទាហរណ៍ 125000 រៀល គឺ «មួយសែនពីរម៉ឺនប្រាំពាន់រៀល»។'
                    : 'Turn 0–9 into ០–៩ and spell the amount for a cheque or invoice. 125,000 riel is «មួយសែនពីរម៉ឺនប្រាំពាន់រៀល».'}
                </p>
                <p lang={locale === 'km' ? 'en' : 'km'} className="mt-2 text-xs text-slate-500 dark:text-slate-500 leading-relaxed">
                  {locale === 'km'
                    ? '125,000 riel is written «មួយសែនពីរម៉ឺនប្រាំពាន់រៀល».'
                    : '១២៥០០០ រៀល សរសេរថា «មួយសែនពីរម៉ឺនប្រាំពាន់រៀល»។'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>០–៩ · រៀល · ដុល្លារ · គត់</span>
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              {locale === 'km' ? 'សម្រាប់ឯកសារ' : 'For documents'}
            </span>
          </div>
        </Link>

        <Link
          href="/tools/khmer-date-converter"
          className="group rounded-2xl p-6 sm:p-7 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>{locale === 'km' ? 'ឧបករណ៍សម្រាប់កម្ពុជា' : 'For Cambodia'}</span>
              </span>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                {locale === 'km' ? 'បើកប្រើប្រាស់ →' : 'Open tool →'}
              </span>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform text-indigo-600 dark:text-indigo-400">
                <span className="text-2xl">ព.ស.</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {locale === 'km' ? 'កាលបរិច្ឆេទពុទ្ធសករាជ និងឆ្នាំសត្វ' : 'Buddhist Era date and animal year'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {locale === 'km'
                    ? 'នៅកម្ពុជា ព.ស. = គ.ស. + ៥៤៣ រហូតដល់វិសាខបូជា និង + ៥៤៤ ចាប់ពីថ្ងៃបន្ទាប់។ ឆ្នាំសត្វទាំង ១២ ប្តូរពេលចូលឆ្នាំខ្មែរ ខែមេសា។'
                    : 'In Cambodia, B.E. is Gregorian + 543 through Visak Bochea and + 544 from the next day. The 12-animal year changes at Khmer New Year in April, not on 1 January.'}
                </p>
                <p lang={locale === 'km' ? 'en' : 'km'} className="mt-2 text-xs text-slate-500 leading-relaxed">
                  {locale === 'km'
                    ? 'B.E. is +543 through Visak Bochea and +544 from the next day.'
                    : 'ព.ស. = គ.ស. + ៥៤៣ រហូតដល់វិសាខបូជា និង + ៥៤៤ ចាប់ពីថ្ងៃបន្ទាប់។'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>ព.ស. · ឆ្នាំទាំង ១២ · ស័ក</span>
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              {locale === 'km' ? 'តាមប្រតិទិនខ្មែរ' : 'Cambodian calendar'}
            </span>
          </div>
        </Link>
      </section>

      {/* Top Ad slot */}
      <AdSlot slotId="home-top-banner" />

      {/* Categories Grid */}
      <section id="categories" className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t.categories}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {locale === 'km' ? 'ជ្រើសរើសតាមផ្នែកដែលអ្នកត្រូវការ' : 'Browse tools organized by category'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(Object.entries(CATEGORIES) as [ToolCategory, (typeof CATEGORIES)['khmer']][]).map(
            ([key, cat]) => {
              const toolCount = TOOLS.filter((t) => t.category === key).length;
              return (
                <Link
                  key={key}
                  href={`/category/${key}`}
                  className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-indigo-400 dark:hover:border-indigo-600 shadow-xs hover:shadow-lg transition-all duration-200"
                >
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <ToolIcon name={cat.icon} className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {cat.name[locale]}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                    {cat.description[locale]}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    <span>
                      {toolCount} {locale === 'km' ? 'ឧបករណ៍' : 'tools'}
                    </span>
                    <span>→</span>
                  </div>
                </Link>
              );
            }
          )}
        </div>
      </section>

      {/* Cambodian Tools (primary focus) */}
      <section id="tools" className="space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Layers className="w-4 h-4" />
            <span>{locale === 'km' ? 'បង្កើតសម្រាប់កម្ពុជា' : 'Made for Cambodia'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            {locale === 'km' ? 'ឧបករណ៍ខ្មែរ' : 'Khmer tools'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {locale === 'km'
              ? 'សរសេរតម្លៃរៀលជាអក្សរ គណនាកាលបរិច្ឆេទពុទ្ធសករាជ កាត់ចន្លោះ ZWSP និងតម្រៀបអក្សរតាមលំដាប់យូនីកូដ។'
              : 'Riel amounts written in official Khmer words, Buddhist Era dates, invisible-character cleanup, and Unicode sorting — the tools this site is actually built around.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {khmerTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Everyday & developer utilities (secondary) */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {locale === 'km' ? 'ឧបករណ៍ប្រើប្រាស់ប្រចាំថ្ងៃ' : 'Everyday utilities'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {locale === 'km'
              ? 'ម៉ាស៊ីនគិតលេខ និងឧបករណ៍សម្រាប់អ្នកអភិវឌ្ឍន៍ ដែលដំណើរការផ្ទាល់ក្នុង Browser។'
              : 'Calculators and developer helpers that run entirely in your browser. Handy, but not why this site exists.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {otherTools.map((tool) => (
            <Link
              key={tool.id}
              href={`/tools/${tool.slug}`}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800/70 hover:border-indigo-300 dark:hover:border-indigo-600/50 text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <ToolIcon name={tool.iconName} className="w-4 h-4 shrink-0 text-slate-400 dark:text-slate-500" />
              <span className="truncate">{tool.name[locale]}</span>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold">
          <Link href="/category/calculator" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            {locale === 'km' ? 'ម៉ាស៊ីនគិតលេខទាំងអស់ →' : 'All calculators →'}
          </Link>
          <Link href="/category/developer" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            {locale === 'km' ? 'ឧបករណ៍អភិវឌ្ឍន៍ទាំងអស់ →' : 'All developer tools →'}
          </Link>
        </div>
      </section>

      {/* Educational Knowledge Base & Guides Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <BookOpen className="w-4 h-4" />
              <span>{locale === 'km' ? 'ចំណេះដឹង & ការណែនាំ' : 'Knowledge & Reference Guides'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              {locale === 'km' ? 'អត្ថបទណែនាំ និងចំណេះដឹងបច្ចេកវិទ្យា' : 'Educational Guides & Documentation'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {locale === 'km'
                ? 'ស្វែងយល់បន្ថែមអំពីប្រព័ន្ធលេខខ្មែរ ប្រាក់រៀល កាលបរិច្ឆេទពុទ្ធសករាជ និងសុវត្ថិភាពកុំព្យូទ័រ។'
                : 'Deep-dive reference articles on Cambodian numeral systems, currency rules, and developer security.'}
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors shrink-0"
          >
            <span>{locale === 'km' ? 'មើលអត្ថបទទាំងអស់' : 'Explore all guides'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-2xs hover:border-indigo-400/80 dark:hover:border-indigo-500/80 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                    {guide.category === 'khmer' ? '🇰🇭 Culture' : '💻 Developer'}
                  </span>
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {guide.title[locale]}
                </h3>
                <p lang={locale === 'km' ? 'en' : 'km'} className="text-xs text-slate-500 dark:text-slate-400">
                  {locale === 'km' ? guide.title.en : guide.title.km}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {guide.summary[locale]}
                </p>
              </div>
              <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                <span>{locale === 'km' ? 'អានលម្អិត' : 'Read Article'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom Ad slot */}
      <AdSlot slotId="home-bottom-banner" />

      {/* Why KhmerTools Value Proposition */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            {locale === 'km' ? 'ហេតុអ្វីត្រូវជ្រើសរើស KhmerTools?' : 'Why Choose KhmerTools?'}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {locale === 'km'
              ? 'រចនាឡើងដើម្បីផ្ដល់នូវបទពិសោធន៍រហ័ស មានសុវត្ថិភាពខ្ពស់ និងឥតគិតថ្លៃជានិច្ច។'
              : 'Engineered for speed, privacy, and simplicity with zero backend tracking.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">
              {locale === 'km' ? 'សុវត្ថិភាពឯកជនភាព ១០០%' : '100% Client-Side Privacy'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {locale === 'km'
                ? 'ទិន្នន័យទាំងអស់របស់អ្នក ត្រូវបានគណនា និងដំណើរការផ្ទាល់ក្នុង Browser ដោយមិនបញ្ជូនចេញក្រៅឡើយ។'
                : 'All calculations and text processing happen securely inside your browser. No server storage or API leaks.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">
              {locale === 'km' ? 'ល្បឿនលឿនទាន់ចិត្ត' : 'Blazing Fast Performance'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {locale === 'km'
                ? 'គ្មានការរង់ចាំ Server ឆ្លើយតប។ ទទួលលទ្ធផលភ្លាមៗនៅពេលអ្នកវាយបញ្ចូល។'
                : 'Zero latency. Built on Next.js with optimized client code for instantaneous response times.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Globe2 className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">
              {locale === 'km' ? 'ឥតគិតថ្លៃ & គ្មានគណនី' : 'No Account & Free Forever'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {locale === 'km'
                ? 'ចូលប្រើប្រាស់បានភ្លាមៗ ដោយមិនបាច់ចុះឈ្មោះ ឬបង់ប្រាក់ឡើយ។'
                : 'Free to use anytime, anywhere on phone, tablet, or desktop with no paywalls or mandatory logins.'}
            </p>
          </div>
        </div>
      </section>

      {/* Homepage FAQ Section */}
      <FAQSection faqs={homeFaqs} />
    </div>
  );
}
