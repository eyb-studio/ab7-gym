import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { PageHero } from "@/components/PageHero";
import { DietPlans } from "@/components/sections/DietPlans";
import { DietMenu } from "@/components/sections/DietMenu";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { whatsappLink } from "@/lib/whatsapp";

export default async function DietFoodPage({
  params,
}: PageProps<"/[lang]/diet-food">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const whatsapp = whatsappLink(
    dict.cta.phone,
    lang === "ar"
      ? "السلام عليكم AB7، أرغب بالاشتراك في باقة الوجبات."
      : "Hi AB7 — I'd like to subscribe to the diet food plan.",
  );

  return (
    <main>
      <PageHero
        eyebrow={dict.diet.eyebrow}
        title={dict.diet.title}
        subtitle={dict.diet.subtitle}
        image="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2400&auto=format&fit=crop"
      />
      <DietPlans dict={dict} whatsappHref={whatsapp} />
      <DietMenu dict={dict} />
      <FinalCTA dict={dict} />
    </main>
  );
}
