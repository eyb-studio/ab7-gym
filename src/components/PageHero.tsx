import { Reveal } from "@/components/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
};

/**
 * Page-level hero used by all sub-pages (Packages, Supplements, Diet, Equipment).
 * Smaller than the home Hero — generous spacing under the fixed Nav, with an
 * optional background image treated to match the cinema look.
 */
export function PageHero({ eyebrow, title, subtitle, image }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-20 pt-40 md:pb-28 md:pt-48">
      {image && (
        <>
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              backgroundImage: `url('${image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "grayscale(1) contrast(1.1) brightness(0.35)",
            }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/50 to-ink" />
        </>
      )}

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Reveal delay={0} fromY={20}>
          <p className="text-mono text-bone/60">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.1} fromY={30}>
          <h1 className="mt-4 text-display text-[clamp(3rem,9vw,8rem)] leading-[0.95] text-bone">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.2} fromY={20}>
            <p className="mt-6 max-w-2xl text-lg text-bone/65 md:text-xl">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
