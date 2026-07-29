"use client";

import { useInView } from "@/hooks/useInView";

export default function StrategicSkill() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="cat" className="py-16 md:py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`rounded-3xl bg-gradient-to-r from-[#1A73E8] to-[#0d47a1] p-8 md:p-12 lg:p-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {/* Left text */}
            <div className="lg:col-span-1">
              <p className="text-blue-200 text-sm font-medium mb-2">
                Who Should Join?
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Strategic Skill
                <br />
                Enhancement
              </h2>
            </div>

            {/* Right cards */}
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
              {/* Tech Professionals */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4 group-hover:bg-white/30 transition-colors">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 11 12 14 22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Tech Professionals
                </h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Enhance expertise, embrace tech, drive innovation with
                  cutting-edge programs in AI, ML, Data Science, and Cloud
                  technologies.
                </p>
              </div>

              {/* Non-Tech Professionals */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4 group-hover:bg-white/30 transition-colors">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                    <line x1="15" y1="3" x2="15" y2="21" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="3" y1="15" x2="21" y2="15" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Non-Tech Professionals
                </h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Adapt digitally, collaborate in tech-driven environments with
                  programs in Product Management, Business Analytics, and Digital
                  Transformation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
