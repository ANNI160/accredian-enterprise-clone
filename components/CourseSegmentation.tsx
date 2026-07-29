"use client";

import { courseCategories } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import { useInView } from "@/hooks/useInView";
import Image from "next/image";

const categoryImages = [
  "/images/course-program.png",
  "/images/course-industry.png",
  "/images/course-topic.png",
  "/images/course-level.png",
];

export default function CourseSegmentation() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Tailored Course Segmentation"
          highlightedWord="Course Segmentation"
          subtitle="Explore Custom-fit Courses Designed to Address Every Professional Focus"
        />

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12"
        >
          {courseCategories.map((category, i) => (
            <div
              key={category.title}
              className={`group cursor-pointer bg-white dark:bg-gray-950 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-md transition-all duration-500 flex flex-col ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Image area */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={categoryImages[i]}
                  alt={category.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Text area */}
              <div className="flex-1 p-6 flex items-center justify-center bg-white dark:bg-gray-950 transition-colors">
                <h3 className="text-xl font-bold text-[#1A73E8] dark:text-[#4B93F0] text-center">
                  {category.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative dots to match the original design's carousel indicator */}
        <div className="flex justify-center items-center gap-2 mt-12 lg:hidden">
          <div className="w-2.5 h-2.5 rounded-full bg-[#1A73E8]" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
        </div>
      </div>
    </section>
  );
}
