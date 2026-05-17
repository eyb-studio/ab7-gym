import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { PageHero } from "@/components/PageHero";
import { EquipmentGrid } from "@/components/sections/EquipmentGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default async function EquipmentPage({
  params,
}: PageProps<"/[lang]/equipment">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <main>
      <PageHero
        eyebrow={dict.equipment.eyebrow}
        title={dict.equipment.title}
        subtitle={dict.equipment.subtitle}
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2400&auto=format&fit=crop"
      />
      <EquipmentGrid dict={dict} />
      <FinalCTA dict={dict} />
    </main>
  );
}
