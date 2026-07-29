"use client";

import { edgeFeatures } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import { useInView } from "@/hooks/useInView";

const iconBgColors = [
  "from-blue-400 to-blue-600",
  "from-blue-500 to-blue-700",
  "from-blue-400 to-blue-600",
  "from-blue-500 to-blue-700",
  "from-blue-400 to-blue-600",
  "from-blue-500 to-blue-700",
  "from-blue-400 to-blue-600",
];

export default function AccredianEdge() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="The Accredian Edge"
          highlightedWord="Accredian Edge"
          subtitle="Key Aspects of Our Strategic Training"
        />

        {/* Timeline Layout */}
        <div ref={ref} className="relative mt-12">
          {/* Desktop timeline */}
          <div className="hidden lg:block">
            {/* Connecting line */}
            <div className="absolute top-[72px] left-[8%] right-[8%] h-0.5 border-t-2 border-dashed border-gray-300 z-0" />

            <div className="grid grid-cols-7 gap-4 relative z-10">
              {edgeFeatures.map((feature, i) => (
                <div
                  key={feature.title}
                  className={`flex flex-col items-center transition-all duration-700 ${
                    isInView
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  {/* Description above for even indices */}
                  {i % 2 === 0 && (
                    <div className="text-center mb-4 min-h-[80px] flex flex-col justify-end">
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  )}
                  {i % 2 === 1 && <div className="min-h-[80px]" />}

                  {/* Circle icon */}
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-blue-200 flex items-center justify-center">
                      <div
                        className={`w-12 h-12 rounded-full bg-gradient-to-br ${iconBgColors[i]} flex items-center justify-center shadow-lg shadow-blue-500/20`}
                      >
                        <span className="text-xl">{feature.icon}</span>
                      </div>
                    </div>
                    {/* Vertical connector line */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-4 bg-[#1A73E8] -bottom-4" />
                  </div>

                  {/* Description below for odd indices */}
                  {i % 2 === 1 && (
                    <div className="text-center mt-8 min-h-[80px]">
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  )}
                  {i % 2 === 0 && <div className="mt-8 min-h-[80px]" />}

                  {/* Arrow connector (except last) */}
                  {i < edgeFeatures.length - 1 && (
                    <div className="absolute top-[72px] -right-2 text-gray-400 text-lg hidden lg:block">
                      »
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile layout - vertical cards */}
          <div className="lg:hidden space-y-4">
            {edgeFeatures.map((feature, i) => (
              <div
                key={feature.title}
                className={`flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 transition-all duration-500 ${
                  isInView
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${iconBgColors[i]} flex items-center justify-center shadow-md`}
                >
                  <span className="text-lg">{feature.icon}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    {feature.title}
                  </h4>
                  <p className="text-gray-500 text-xs mt-1 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
