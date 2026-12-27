interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={`flex flex-col max-w-2xl ${
        align === "center" ? "text-center mx-auto items-center" : "text-left items-start"
      } ${className}`}
    >
      {eyebrow && (
        <p
          className={`text-[11px] font-medium uppercase tracking-[0.24em] mb-3 ${
            isDark ? "text-champagne" : "text-brass-dark"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.1] ${
          isDark ? "text-cream" : "text-lagoon-deep"
        }`}
      >
        {title}
      </h2>
      <div className={`brass-rule my-4 ${align === "center" ? "mx-auto" : ""}`} aria-hidden="true" />
      {description && (
        <p className={`text-[15px] leading-[1.75] ${isDark ? "text-alabaster/80" : "text-driftwood"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

