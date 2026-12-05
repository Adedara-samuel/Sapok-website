import { MaskedLines, Reveal } from "./motion";

/** Section heading in the house code-comment voice: `// 02 — services`. */
export function SectionHead({
  n,
  tag,
  title,
  highlight,
  intro,
  align = "left",
  action,
}: {
  n?: number;
  tag: string;
  title: string;
  highlight?: string;
  intro?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div className={`mb-12 flex flex-col gap-6 md:mb-16 ${center ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"}`}>
      <div className={center ? "max-w-3xl" : "max-w-3xl"}>
        <Reveal className={`mb-5 flex items-center gap-3 font-mono text-[12px] text-muted ${center ? "justify-center" : ""}`}>
          <span className="text-teal">{"//"}</span>
          {n ? <span className="text-paper">{String(n).padStart(2, "0")}</span> : null}
          <span className="h-px w-8 bg-line" />
          <span className="uppercase tracking-[0.2em]">{tag}</span>
        </Reveal>
        <h2 className="font-display text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
          <MaskedLines lines={highlight ? [title, highlight] : [title]} highlightLast={!!highlight} />
        </h2>
        {intro ? (
          <Reveal delay={0.2} className={`mt-5 text-base leading-relaxed text-muted sm:text-lg ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
            {intro}
          </Reveal>
        ) : null}
      </div>
      {action ? <Reveal delay={0.25}>{action}</Reveal> : null}
    </div>
  );
}

export const shell = "mx-auto w-full max-w-7xl px-5 sm:px-8";
export const sectionY = "py-20 md:py-28";
