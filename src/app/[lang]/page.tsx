import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { IntroAnimation } from "@/components/IntroAnimation";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Space } from "@/components/sections/Space";
import { Disciplines } from "@/components/sections/Disciplines";
import { Coaches } from "@/components/sections/Coaches";
import { ShopTeasers } from "@/components/sections/ShopTeasers";
import { Voices } from "@/components/sections/Voices";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <IntroAnimation />
      <main>
        <Hero dict={dict} lang={lang} />
        <Manifesto dict={dict} />
        <Space dict={dict} />
        <Disciplines dict={dict} />
        <Coaches dict={dict} />
        <ShopTeasers dict={dict} lang={lang} />
        <Voices dict={dict} />
        <FinalCTA dict={dict} />
      </main>
    </>
  );
}
