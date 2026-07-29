"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import { useInView } from "@/hooks/useInView";

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="faqs" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Frequently Asked Questions"
          highlightedWord="Questions"
          subtitle="Everything You Need to Know About Our Enterprise Solutions"
        />

        <div ref={ref} className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border border-gray-100 overflow-hidden transition-all duration-500 ${
                openIndex === i
                  ? "bg-blue-50/50 border-blue-100 shadow-sm"
                  : "bg-white hover:border-gray-200"
              } ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left group"
              >
                <span
                  className={`font-semibold text-sm md:text-base pr-4 transition-colors ${
                    openIndex === i ? "text-[#1A73E8]" : "text-gray-800"
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === i
                      ? "bg-[#1A73E8] rotate-180"
                      : "bg-gray-100 group-hover:bg-gray-200"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 transition-colors ${
                      openIndex === i ? "text-white" : "text-gray-500"
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-[300px]" : "max-h-0"
                }`}
              >
                <div className="px-5 md:px-6 pb-5 md:pb-6">
                  <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
