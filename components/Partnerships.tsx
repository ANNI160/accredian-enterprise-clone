"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import { useInView } from "@/hooks/useInView";

export default function Partnerships() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="clients" className="py-16 md:py-24 bg-white dark:bg-gray-950 transition-colors duration-300" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Proven Partnerships"
          highlightedWord="Partnerships"
          subtitle="Successful Collaborations With the Industry's Best"
        />

        <div className="mt-16 flex justify-center">
          <div
            className={`flex flex-wrap items-center justify-center gap-12 md:gap-24 transition-all duration-1000 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            {/* Bayer */}
            <div className="flex-shrink-0 flex justify-center items-center opacity-80 hover:opacity-100 transition-opacity duration-300">
              <div className="relative w-16 h-16 rounded-full border-[4px] border-t-[#87D30F] border-r-[#87D30F] border-b-[#00A1E0] border-l-[#00A1E0] flex items-center justify-center">
                <div className="absolute inset-0 flex flex-col justify-between items-center py-2">
                  <span className="text-[7px] font-bold text-gray-800 dark:text-gray-200 leading-none">B</span>
                  <span className="text-[7px] font-bold text-gray-800 dark:text-gray-200 leading-none">A</span>
                  <span className="text-[7px] font-bold text-transparent leading-none">Y</span>
                  <span className="text-[7px] font-bold text-gray-800 dark:text-gray-200 leading-none">E</span>
                  <span className="text-[7px] font-bold text-gray-800 dark:text-gray-200 leading-none">R</span>
                </div>
                <span className="text-[10px] font-bold text-gray-800 dark:text-gray-200 tracking-wider relative z-10 bg-white dark:bg-gray-950 px-0.5 transition-colors duration-300">BAYER</span>
              </div>
            </div>

            {/* Reliance */}
            <div className="flex-shrink-0 flex flex-col items-center opacity-80 hover:opacity-100 transition-opacity duration-300">
              <div className="w-8 h-8 rounded-full bg-[#D1AC47] flex items-center justify-center">
                <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C8 2 6 7 6 12C6 17 8 22 12 22C16 22 18 17 18 12C18 7 16 2 12 2Z" />
                </svg>
              </div>
              <div className="text-gray-800 dark:text-gray-200 font-serif font-semibold text-lg leading-tight mt-2 transition-colors">Reliance</div>
              <div className="text-gray-500 dark:text-gray-400 text-[9px] uppercase tracking-wide">Industries Limited</div>
            </div>

            {/* HCL */}
            <div className="flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity duration-300">
              <div className="text-[#0071C5] dark:text-[#3B92D1] font-black text-3xl italic tracking-tighter transition-colors" style={{ fontFamily: "Arial Black, sans-serif" }}>
                HCL
              </div>
            </div>

            {/* IBM */}
            <div className="flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity duration-300">
              <div 
                className="font-black text-4xl tracking-tighter bg-clip-text text-transparent dark:opacity-90" 
                style={{ 
                  fontFamily: "Arial Black, sans-serif",
                  backgroundImage: "repeating-linear-gradient(to bottom, #0530AD 0px, #0530AD 4px, transparent 4px, transparent 6px)"
                }}
              >
                IBM
              </div>
            </div>

            {/* CRIF */}
            <div className="flex-shrink-0 flex items-start opacity-80 hover:opacity-100 transition-opacity duration-300">
              <span className="text-[#00519E] dark:text-[#2573B7] font-black text-3xl italic tracking-tighter transition-colors" style={{ fontFamily: "Arial Black, sans-serif" }}>CRIF</span>
              <div className="w-2 h-2 rounded-full bg-[#F37021] ml-0.5 mt-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
