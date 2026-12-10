import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { TOOLS, getToolBySlug, CATEGORIES } from '@/lib/tools-registry';
import { SITE_URL } from '@/lib/site-config';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ToolRenderer } from '@/components/tools/ToolRenderer';
import { ToolCard } from '@/components/common/ToolCard';
import { FAQSection } from '@/components/common/FAQSection';
import { AdSlot } from '@/components/layout/AdSlot';
import { ToolIcon } from '@/components/common/ToolIcon';
import { getToolEditorial } from '@/lib/tool-details';
import { getGuideBySlug } from '@/lib/guides-data';
import { numberToKhmerCurrency } from '@/lib/khmer-converter';
import { analyzeKhmerText, highlightZWSP, normalizeKhmerUnicode, ZWSP } from '@/lib/khmer-text';
import { getKhmerZodiacInfo } from '@/lib/khmer-zodiac';
import {
  ShieldCheck,
  BookOpen,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Briefcase,
  Layers,
  ArrowRight,
} from 'lucide-react';

function checkedExamples(
  slug: string
): { title: string; titleKm?: string; intro: string; introKm?: string; rows: { input: string; output: string }[] } | null {
  if (slug === 'khmer-number-converter') {
    const amounts = [4500, 125000, 1005, 2350000];
    return {
      title: 'Spellings this tool produces',
      titleKm: 'ការសរសេរជាអក្សរដែលឧបករណ៍នេះបង្កើត',
      intro: 'Each line is the cheque spelling from the same function as the converter above: Khmer words, then the amount in Khmer digits.',
      introKm: 'បន្ទាត់នីមួយៗគឺជាការសរសេរចំនួនជាអក្សរខ្មែរសម្រាប់សែក ដែលបង្កើតដោយមុខងារដូចគ្នានឹងឧបករណ៍ខាងលើ៖ ជាពាក្យខ្មែរ បន្ទាប់មកជាលេខខ្មែរ។',
      rows: amounts.map((amount) => ({
        input: amount.toLocaleString('en-US'),
        output: numberToKhmerCurrency(amount, 'KHR'),
      })),
    };
  }

  if (slug === 'khmer-date-converter') {
    const samples = [
      new Date(2026, 1, 14),
      new Date(2026, 3, 14),
      new Date(2026, 10, 15),
    ];
    return {
      title: 'Dates this tool produces',
      titleKm: 'កាលបរិច្ឆេទដែលឧបករណ៍នេះបង្កើត',
      intro: 'Buddhist Era on this page adds 543 years through Visak Bochea and 544 years from the day after Visak Bochea, so the B.E. year changes in late April or May. The 12-animal cycle changes separately at Khmer New Year in mid-April.',
      introKm: 'នៅលើទំព័រនេះ ពុទ្ធសករាជបូក ៥៤៣ ឆ្នាំ រហូតដល់វិសាខបូជា និងបូក ៥៤៤ ឆ្នាំ ចាប់ពីថ្ងៃបន្ទាប់ពីវិសាខបូជា ដូច្នេះឆ្នាំព.ស. ប្តូរនៅចុងខែមេសា ឬខែឧសភា។ ឆ្នាំសត្វទាំង ១២ វិញ ប្តូរដោយឡែកនៅចូលឆ្នាំខ្មែរ កណ្តាលខែមេសា។',
      rows: samples.map((date) => {
        const info = getKhmerZodiacInfo(date);
        const label = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        return {
          input: label,
          output: `ព.ស. ${info.beYearKhmer} (${info.beYear}) · ឆ្នាំ${info.animal.khmer} (${info.animal.english}) · ${info.sak.khmer}`,
        };
      }),
    };
  }

  if (slug === 'khmer-text-utilities') {
    const sample = `សួស្តី${ZWSP}ពិភពលោក`;
    const stats = analyzeKhmerText(sample);
    return {
      title: 'What the counter sees in one sentence',
      titleKm: 'អ្វីដែលឧបករណ៍រាប់ឃើញក្នុងប្រយោគមួយ',
      intro: 'The sample is “សួស្តី” and “ពិភពលោក” with one invisible word break (U+200B) between them. No visible space is required.',
      introKm: 'គំរូគឺពាក្យ «សួស្តី» និង «ពិភពលោក» ដោយមានចន្លោះបំបែកពាក្យមើលមិនឃើញមួយ (U+200B) នៅចន្លោះ។ មិនចាំបាច់មានចន្លោះឃើញឡើយ។',
      rows: [
        { input: 'Marked word break', output: highlightZWSP(sample, '│') },
        { input: 'Zero-width spaces', output: String(stats.zwspCount) },
        { input: 'Consonants', output: String(stats.consonantsCount) },
        { input: 'Dependent vowels', output: String(stats.dependentVowelsCount) },
      ],
    };
  }

  if (slug === 'khmer-unicode-sorter') {
    const broken = '\u1781\u17B6\u17D2\u1798';
    return {
      title: 'One order this fixer repairs',
      titleKm: 'លំដាប់មួយដែលឧបករណ៍នេះជួសជុល',
      intro: 'Unicode wants consonant, then coeng and subscript, then the vowel. The first cell is vowel-before-coeng. The second cell is the same syllables after normalizeKhmerUnicode.',
      introKm: 'យូនីកូដតម្រូវឱ្យមានតួអក្សរ បន្ទាប់មកជើង និងស្រៈ។ ប្រអប់ទីមួយគឺស្រៈមុនជើង។ ប្រអប់ទីពីរគឺព្យាង្គដូចគ្នាបន្ទាប់ពី normalizeKhmerUnicode។',
      rows: [
        { input: 'Typed vowel before coeng', output: broken },
        { input: 'After repair', output: normalizeKhmerUnicode(broken) },
      ],
    };
  }

  return null;
}

interface ToolPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return TOOLS.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: 'Tool Not Found',
    };
  }

  const title = tool.name.en;
  const description = tool.description.en;

  return {
    title,
    description,
    keywords: [...tool.tags, tool.name.en, tool.name.km, 'KhmerTools'],
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
    openGraph: {
      title: `${tool.name.en} | KhmerTools 🇰🇭`,
      description: tool.shortDescription.en,
      url: `${SITE_URL}/tools/${tool.slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.name.en} | KhmerTools 🇰🇭`,
      description: tool.shortDescription.en,
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const categoryInfo = CATEGORIES[tool.category];
  const editorial = getToolEditorial(tool.slug, tool.name, tool.category);
  const relatedGuide = editorial.relatedGuideSlug
    ? getGuideBySlug(editorial.relatedGuideSlug)
    : undefined;

  const combinedFaqs = [...(tool.faqs || []), ...(editorial.extraFaqs || [])];

  const examples = checkedExamples(tool.slug);

  const relatedTools = TOOLS.filter(
    (t) => t.category === tool.category && t.slug !== tool.slug
  ).slice(0, 3);

  // Schema.org Structured Data with Rich Snippets (WebApplication, BreadcrumbList, FAQPage)
  const schemaGraph: Record<string, unknown>[] = [
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/tools/${tool.slug}#webapp`,
      name: tool.name.en,
      description: tool.description.en,
      url: `${SITE_URL}/tools/${tool.slug}`,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/tools/${tool.slug}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: categoryInfo.name.en,
          item: `${SITE_URL}/category/${tool.category}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: tool.name.en,
          item: `${SITE_URL}/tools/${tool.slug}`,
        },
      ],
    },
  ];

  if (combinedFaqs.length > 0) {
    schemaGraph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/tools/${tool.slug}#faq`,
      mainEntity: combinedFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question.en,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer.en,
        },
      })),
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': schemaGraph,
  };

  return (
    <article className="max-w-4xl mx-auto space-y-10 py-2 sm:py-6">
      {/* JSON-LD for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <Breadcrumb
        items={[
          { label: categoryInfo.name.en, href: `/category/${tool.category}` },
          { label: tool.name.en },
        ]}
      />

      {/* Tool Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
              {categoryInfo.name.en}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/50">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              <span>100% Client-Side</span>
            </span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Tools</span>
          </Link>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <ToolIcon name={tool.iconName} className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              {tool.name.en}
            </h1>
            <p lang="km" className="mt-1 text-base text-slate-700 dark:text-slate-300">
              {tool.name.km}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {tool.description.en}
            </p>
            <p lang="km" className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {tool.description.km}
            </p>
          </div>
        </div>
      </div>

      {/* Top AdSlot */}
      <AdSlot slotId="tool-top-banner" />

      {/* Main Interactive Tool UI */}
      <div className="mt-6">
        <ToolRenderer slug={tool.slug} />
      </div>

      {/* Bottom AdSlot */}
      <AdSlot slotId="tool-bottom-banner" />

      {examples && (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            {examples.title}
            {examples.titleKm && (
              <span lang="km" className="block text-base font-semibold text-slate-500 dark:text-slate-400 mt-1">
                {examples.titleKm}
              </span>
            )}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {examples.intro}
          </p>
          {examples.introKm && (
            <p lang="km" className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {examples.introKm}
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wide text-slate-500">
                  <th className="py-2 pr-4 font-semibold">Input</th>
                  <th className="py-2 font-semibold">Result</th>
                </tr>
              </thead>
              <tbody>
                {examples.rows.map((row) => (
                  <tr key={row.input} className="border-b border-slate-100 dark:border-slate-800/80 align-top">
                    <td className="py-3 pr-4 text-slate-700 dark:text-slate-300 whitespace-nowrap">{row.input}</td>
                    <td lang="km" className="py-3 text-slate-900 dark:text-slate-100">{row.output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Deep Dive & How It Works (High Value Editorial Content) */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              About & How It Works
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Technical calculation logic, standards, and operational details
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>{editorial.overview.en}</p>
          <p lang="km">{editorial.overview.km}</p>

          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 pt-2">
            How the result is produced
          </h3>
          <p>{editorial.howItWorks.en}</p>
          <p lang="km">{editorial.howItWorks.km}</p>
        </div>

        {/* Technical Standards Box */}
        <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 text-xs text-indigo-900 dark:text-indigo-300 space-y-1">
          <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-600 dark:text-indigo-400 block">
            Technical Standards & Compliance
          </span>
          <p>{editorial.standards.en}</p>
          <p lang="km">{editorial.standards.km}</p>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          <span>Key Features & Capabilities</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {editorial.features.map((feat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-1.5"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {feat.title.en}
                <span lang="km" className="block font-medium text-slate-500 dark:text-slate-400">
                  {feat.title.km}
                </span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {feat.desc.en}
              </p>
              <p lang="km" className="text-xs text-slate-500 dark:text-slate-500 leading-relaxed">
                {feat.desc.km}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Real-World Use Cases */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-indigo-500" />
          <span>Practical Real-World Use Cases</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {editorial.useCases.map((uc, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-2xs space-y-1.5"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {uc.title.en}
                <span lang="km" className="block font-medium text-slate-500 dark:text-slate-400">
                  {uc.title.km}
                </span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                {uc.desc.en}
              </p>
              <p lang="km" className="text-xs text-slate-500 leading-relaxed">
                {uc.desc.km}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Use Section */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            How to Use
          </h2>
        </div>

        <div className="space-y-2 pt-2">
          <ol className="space-y-3 text-sm text-slate-600 dark:text-slate-400 list-decimal list-inside">
            {tool.instructions.en.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                <span>{step}</span>
                {tool.instructions.km[idx] && (
                  <span lang="km" className="block text-slate-500 dark:text-slate-500 mt-0.5">
                    {tool.instructions.km[idx]}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Related Educational Guide Banner */}
      {relatedGuide && (
        <div className="p-5 sm:p-6 rounded-2xl bg-linear-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-200/60 dark:border-indigo-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              In-Depth Educational Guide
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {relatedGuide.title.en}
              <span lang="km" className="block text-sm font-medium text-slate-600 dark:text-slate-300">
                {relatedGuide.title.km}
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl">
              {relatedGuide.summary.en}
            </p>
            <p lang="km" className="text-xs text-slate-500 dark:text-slate-500 max-w-xl">
              {relatedGuide.summary.km}
            </p>
          </div>
          <Link
            href={`/guides/${relatedGuide.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shrink-0 transition-colors shadow-xs"
          >
            <span>Read Full Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Extended FAQs Accordion (Clean English) */}
      <FAQSection faqs={combinedFaqs} />

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span>Related {categoryInfo.name.en}</span>
            </h2>
            <Link
              href={`/category/${tool.category}`}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedTools.map((relTool) => (
              <ToolCard
                key={relTool.id}
                tool={{
                  id: relTool.id,
                  slug: relTool.slug,
                  category: relTool.category,
                  name: relTool.name,
                  shortDescription: relTool.shortDescription,
                  iconName: relTool.iconName,
                  popular: relTool.popular,
                  tags: relTool.tags,
                }}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
