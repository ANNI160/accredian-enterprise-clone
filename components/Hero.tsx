"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";

interface HeroProps {
  onEnquire: () => void;
}

export default function Hero({ onEnquire }: HeroProps) {
  const { ref, isInView } = useInView(0.1);

  const features = [
    "Tailored Solutions",
    "Industry Insights",
    "Expert Guidance",
  ];

  return (
    <section id="home" className="pt-20 md:pt-24 pb-8" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-blue-50 via-blue-50/50 to-white overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div
              className={`p-8 md:p-12 lg:p-16 transition-all duration-700 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-gray-900 leading-tight">
                Next-Gen{" "}
                <span className="text-[#1A73E8]">Expertise</span>
                <br />
                For Your{" "}
                <span className="text-[#1A73E8]">Enterprise</span>
              </h1>

              <p className="mt-5 text-gray-600 text-lg leading-relaxed max-w-md">
                Cultivate high-performance teams through expert learning.
              </p>

              <div className="mt-6 flex flex-wrap gap-4">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-green-100">
                      <svg
                        className="w-3 h-3 text-green-600"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M2 6l3 3 5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={onEnquire}
                className="mt-8 px-8 py-3.5 bg-[#1A73E8] text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:bg-[#1557b0] hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Enquire Now
              </button>
            </div>

            {/* Right Image */}
            <div
              className={`hidden lg:flex items-end justify-center relative h-full min-h-[400px] transition-all duration-700 delay-200 ${
                isInView
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8"
              }`}
            >
              <Image
                src="/hero-professionals.png"
                alt="Enterprise training professionals"
                width={500}
                height={400}
                className="object-contain object-bottom"
                priority
              />

              {/* Decorative elements */}
              <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-blue-200/30 blur-xl" />
              <div className="absolute bottom-20 right-4 w-16 h-16 rounded-full bg-blue-300/20 blur-lg" />
            </div>
          </div>

          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-100/50 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
