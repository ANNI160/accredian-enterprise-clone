interface SectionHeaderProps {
  title: string;
  highlightedWord: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeader({
  title,
  highlightedWord,
  subtitle,
  className = "",
}: SectionHeaderProps) {
  // Split title around the highlighted word
  const parts = title.split(highlightedWord);

  return (
    <div className={`text-center mb-12 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        {parts[0]}
        <span className="text-[#1A73E8]">{highlightedWord}</span>
        {parts[1] || ""}
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-500 text-base md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
