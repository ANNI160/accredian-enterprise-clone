"use client";

import { howItWorksSteps } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import { useInView } from "@/hooks/useInView";

export default function HowItWorks() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="How It Works"
          highlightedWord="It Works"
          subtitle="A Seamless Journey From Assessment to Impact"
        />

        <div ref={ref} className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical line connector */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1A73E8] via-blue-300 to-blue-100 hidden sm:block" />

            <div className="space-y-8">
              {howItWorksSteps.map((step, i) => (
                <div
                  key={step.step}
                  className={`relative flex items-start gap-4 md:gap-6 transition-all duration-600 ${
                    isInView
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-6"
                  }`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  {/* Step number circle */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#1A73E8] flex items-center justify-center shadow-lg shadow-blue-500/25">
                      <span className="text-white font-bold text-lg md:text-xl">
                        {step.step}
                      </span>
                    </div>
                  </div>

                  {/* Content card */}
                  <div className="flex-1 bg-white rounded-2xl p-5 md:p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300 group">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#1A73E8] transition-colors">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-gray-500 text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
