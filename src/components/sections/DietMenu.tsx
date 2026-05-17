import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import type { Dictionary } from "@/lib/dictionaries";

type Props = { dict: Dictionary };

const MENU_IMAGES = [
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop",
];

export function DietMenu({ dict }: Props) {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionHeader
          eyebrow={dict.diet.menu_eyebrow}
          title={dict.diet.menu_title}
        />

        <div className="mt-16 grid grid-cols-1 gap-px bg-bone/10 md:grid-cols-2 lg:grid-cols-3">
          {dict.diet.menu.map((m, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} fromY={30}>
              <article className="group flex h-full flex-col bg-ink">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-cinema)] group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${MENU_IMAGES[i % MENU_IMAGES.length]}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      filter: "grayscale(1) contrast(1.1) brightness(0.75)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                  <div className="absolute left-5 top-5 frame-thin px-3 py-1">
                    <span className="text-mono text-bone">{m.meal}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="text-display text-2xl text-bone md:text-3xl">
                    {m.name}
                  </h3>
                  <p className="mt-3 text-bone/55">{m.macros}</p>
                  <p className="mt-1 text-mono text-bone/40">{m.kcal}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
