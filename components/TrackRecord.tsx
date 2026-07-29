"use client";

import { stats } from "@/lib/data";
import { useCountUp } from "@/hooks/useCountUp";
import SectionHeader from "@/components/ui/SectionHeader";

function StatCard({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const { formattedCount, ref } = useCountUp(value, 2000);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center p-6 group"
    >
      <div className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-blue-50 border border-blue-100 mb-4 group-hover:bg-blue-100 group-hover:border-blue-200 transition-all duration-300">
        <span className="text-2xl md:text-3xl font-bold text-[#1A73E8]">
          {formattedCount}
          {suffix}
        </span>
      </div>
      <p className="text-gray-600 text-sm md:text-base max-w-[200px] leading-snug">
        {label}
      </p>
    </div>
  );
}

export default function TrackRecord() {
  return (
    <section id="stats" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Track Record"
          highlightedWord="Track Record"
          subtitle="The Numbers Behind Our Success"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
