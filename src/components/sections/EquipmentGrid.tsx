import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/lib/dictionaries";

type Props = { dict: Dictionary };

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

export function EquipmentGrid({ dict }: Props) {
  return (
    <section className="relative bg-coal pb-24 pt-8 md:pb-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {dict.equipment.categories.map((cat, i) => (
          <div
            key={cat.name}
            className="border-t border-bone/10 py-16 first:border-t-0 first:pt-0 md:py-24"
          >
            {/* Group header */}
            <Reveal delay={0} fromY={30}>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
                <div className="flex-1">
                  <p className="text-mono text-bone/40">
                    0{i + 1} / 0{dict.equipment.categories.length}
                  </p>
                  <h2 className="mt-2 text-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] text-bone">
                    {cat.name}
                  </h2>
                  <p className="mt-4 max-w-2xl text-bone/65">{cat.summary}</p>
                </div>
                <p className="text-mono text-bone/40">
                  {cat.items.length} {dict.equipment.count_label}
                </p>
              </div>
            </Reveal>

            {/* Equipment cards */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-3 xl:grid-cols-6">
              {cat.items.map((item, j) => (
                <Reveal key={item.name} delay={(j % 6) * 0.05} fromY={20}>
                  <figure className="group relative h-full overflow-hidden border border-bone/15 bg-ink">
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <div
                        className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-cinema)] group-hover:scale-110"
                        style={{
                          backgroundImage: `url('${unsplash(item.image)}')`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          filter:
                            "grayscale(1) contrast(1.05) brightness(0.85)",
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />

                      <figcaption className="absolute inset-x-4 bottom-4 md:inset-x-5 md:bottom-5">
                        <span className="text-mono text-bone/50">
                          {String(j + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-1 text-display text-lg leading-tight text-bone md:text-xl">
                          {item.name}
                        </p>
                      </figcaption>
                    </div>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
