"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { FAQS } from "@/lib/constants";
import { getFAQSchema } from "@/lib/seo";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqSchema = getFAQSchema(FAQS);

  return (
    <section className="py-20 px-4 md:px-8 bg-slate-50" id="faqs">
      {/* Inject FAQ Schema dynamically */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqSchema}
      />

      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col gap-3">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            Got Questions?
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-blue-dark tracking-tight leading-tight">
            Frequently Asked HVAC Questions
          </h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            Find quick answers regarding our service calls, warranties, upfront pricing, and cooling system maintenance below.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
              >
                {/* Accordion Toggle Button */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${isOpen ? "bg-brand-blue text-white" : "bg-slate-100 text-slate-500"}`}>
                      <HelpCircle className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-heading font-extrabold text-slate-800 text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-slate-400 shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400 shrink-0 ml-4" />
                  )}
                </button>

                {/* Collapsible Panel */}
                {isOpen && (
                  <div className="px-6 pb-6 pl-14 border-t border-slate-100 text-slate-600 text-sm leading-relaxed animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
