interface SectionHeadingProps {
  headline: string;
  subheadline?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  headline,
  subheadline,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-4xl ${alignClass} ${className}`}>
      <h2 className="type-section-title">{headline}</h2>
      {subheadline && (
        <p
          className={`type-section-subtitle mt-5 max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
        >
          {subheadline}
        </p>
      )}
    </div>
  );
}
