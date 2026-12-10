'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ChevronDown, HelpCircle } from 'lucide-react';

export interface FAQItem {
  question: string | { en: string; km?: string };
  answer: string | { en: string; km?: string };
}

interface FAQSectionProps {
  faqs: FAQItem[];
}

export function FAQSection({ faqs }: FAQSectionProps) {
  const { locale, t } = useApp();
  const [openIndexes, setOpenIndexes] = useState<number[]>(() => faqs.map((_, index) => index));

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
          <HelpCircle className="w-5 h-5" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          {t.faqs}
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndexes.includes(index);
          const questionText =
            typeof faq.question === 'string'
              ? faq.question
              : (locale === 'km' && faq.question.km) || faq.question.en;
          const questionAlt =
            typeof faq.question === 'string'
              ? null
              : locale === 'km'
                ? faq.question.en
                : faq.question.km;
          const answerText =
            typeof faq.answer === 'string'
              ? faq.answer
              : (locale === 'km' && faq.answer.km) || faq.answer.en;
          const answerAlt =
            typeof faq.answer === 'string'
              ? null
              : locale === 'km'
                ? faq.answer.en
                : faq.answer.km;

          return (
            <div
              key={index}
              className="border border-slate-200/80 dark:border-slate-800/80 rounded-xl overflow-hidden bg-white dark:bg-slate-900/60 transition-all duration-200"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenIndexes((current) =>
                    isOpen ? current.filter((item) => item !== index) : [...current, index]
                  )
                }
                className="w-full flex items-center justify-between p-4 text-left font-medium text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <span className="pr-4">
                  <span className="block">{questionText}</span>
                  {questionAlt && questionAlt !== questionText && (
                    <span
                      lang={locale === 'km' ? 'en' : 'km'}
                      className="block mt-1 text-xs font-normal text-slate-500 dark:text-slate-400"
                    >
                      {questionAlt}
                    </span>
                  )}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-indigo-500' : ''
                  }`}
                />
              </button>
              <div
                className={`px-4 pb-4 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-950/30 space-y-3 ${
                  isOpen ? '' : 'hidden'
                }`}
              >
                <p>{answerText}</p>
                {answerAlt && answerAlt !== answerText && (
                  <p lang={locale === 'km' ? 'en' : 'km'} className="text-slate-500 dark:text-slate-400">
                    {answerAlt}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
