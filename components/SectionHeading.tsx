import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  number?: string; // e.g. "03" → renders [03] chip
  description?: string;
  align?: "left" | "center";
}

/** Split text into per-character spans (keeping words unbreakable) for the cascade. */
export function SplitChars({ text, accent = false }: { text: string; accent?: boolean }) {
  let index = 0;
  return (
    <>
      {text.split(" ").map((word, w) => (
        <span
          key={w}
          className="inline-block whitespace-nowrap"
          style={accent ? { color: "#ff8a3d" } : undefined}
        >
          {word.split("").map((ch, c) => (
            <span
              key={c}
              className="ch"
              style={{ ["--ch-i" as string]: index++ }}
              aria-hidden="true"
            >
              {ch}
            </span>
          ))}
          {w < text.split(" ").length - 1 && <span className="ch" style={{ ["--ch-i" as string]: index++ }} aria-hidden="true">&nbsp;</span>}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </>
  );
}

export default function SectionHeading({ eyebrow, title, number, description, align = "left" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "text-center" : ""}>
      <p className={`eyebrow ${centered ? "justify-center" : ""}`}>
        {number && <span className="num-chip">[{number}]</span>}
        {eyebrow}
      </p>
      <h2 className="mega mt-5 text-[1.4rem] leading-[1.18] text-snow sm:text-[1.8rem] lg:text-[2rem]">
        <SplitChars text={title} />
      </h2>
      {description && (
        <p className={`mt-6 max-w-2xl text-[15.5px] leading-relaxed text-fog sm:text-[16.5px] ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
