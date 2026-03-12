"use client";

import Image from "next/image";
import Link from "next/link";

// Contenu depuis content.md
const heroTitle = "Atelier et galerie — Estampes artisanales & jolis dessins";
const heroSubtitle = "Le Shopayado. Taxidermiste de chimères. Lyon, montée de la Grande Côte.";
const aboutTitle = "Le Shopayado — atelier & galerie à Lyon";
const aboutText =
  "Atelier et galerie sur les pentes de la Croix-Rousse. Estampes artisanales, jolis dessins, univers singulier. Taxidermiste de chimères : créations uniques entre art et curiosité. Ouvert jeudi, vendredi et samedi 11h–19h. Bienvenue dans l'antre.";
const ctaFinalTitle = "Passez à la galerie";
const ctaFinalText = "63 montée de la Grande Côte, Lyon 1er. Jeudi–Samedi 11h–19h.";
const GOOGLE_PLACE_URL = "https://www.google.com/maps/search/?api=1&query=Le+Shopayado+63+montée+Grande+Côte+Lyon";

const GOOGLE_AVIS = [
  { authorName: "Marie L.", rating: 5, text: "Galerie et atelier hors du commun. Les estampes et l'univers des chimères sont fascinants.", googleMapsUri: "https://maps.app.goo.gl/NzGdHq7E3WWnaerq6" },
  { authorName: "Pierre D.", rating: 5, text: "Un vrai coup de cœur. Créations singulières, accueil chaleureux.", googleMapsUri: "https://maps.app.goo.gl/jz1LYWJuJieQbRcEA" },
  { authorName: "Sophie M.", rating: 5, text: "Atelier et galerie comme on en fait plus. À découvrir sur la montée de la Grande Côte.", googleMapsUri: "https://maps.app.goo.gl/PLdspmTcdoCK5qSo8" },
];

const MEDIAS = [
  { name: "Mapcarta", url: "https://mapcarta.com/fr/N11564357630" },
  { name: "My Presqu'île", url: "https://mypresquile.com/commerces-e-shop/art-de-vivre-et-decoration/cecile-m/" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Header — logo + hero image + sticker (template Figma) */}
      <header className="flex flex-col items-start px-4 md:px-10 pt-16 md:pt-[150px] gap-11 max-w-[1200px] mx-auto w-full">
        <div className="w-full flex flex-row items-end gap-3">
          <div className="relative w-full aspect-[1120/150] md:aspect-[1120/570] rounded-figma overflow-hidden bg-body/10">
            <Image
              src="/images/hero.png"
              alt="Le Shopayado — atelier et galerie"
              fill
              className="object-cover object-[75%_50%]"
              sizes="(max-width: 768px) 100vw, 1120px"
              priority
            />
            {/* Sticker type Figma — badge jaune (à droite pour ne pas recouvrir la personne) */}
            <div className="absolute inset-0 flex items-center justify-end p-4 md:p-8 md:pr-12">
              <div className="bg-accent rounded-[12px] shadow-sm flex flex-col items-center justify-center gap-2 px-6 py-5 md:px-8 md:py-[50px]">
                <span className="font-heading font-bold text-caption uppercase text-body text-center">
                  Bienvenue
                </span>
                <span className="font-heading font-medium text-paragraph text-body text-center max-w-[140px]">
                  Ouvert Jeu–Sam 11h–19h
                </span>
                <span className="font-heading font-bold text-[11px] uppercase tracking-[0.02em] text-body">
                  Lyon Croix-Rousse
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Who we are — section centrée (template Figma) */}
      <section className="flex flex-col items-center py-[120px] px-4 md:py-[120px] md:px-[174px] gap-10 max-w-[1500px] mx-auto w-full">
        <div className="flex flex-col items-center gap-5 max-w-[740px]">
          <span className="font-heading font-bold text-caption uppercase tracking-[0.02em] text-muted">
            À propos
          </span>
          <h2 className="font-heading font-bold text-heading-2 md:text-[40px] text-center text-headline tracking-[-0.025em]">
            {aboutTitle}
          </h2>
          <p className="font-body text-paragraph text-body text-center leading-[140%]">
            {aboutText}
          </p>
          <Link
            href="/a-propos"
            className="inline-flex items-center justify-center gap-2 px-3 py-1.5 md:px-3 md:py-1.5 bg-accent rounded-button font-heading font-bold text-caption uppercase text-body"
          >
            <span className="w-1 h-1 rounded-full bg-link" />
            En savoir plus
          </Link>
        </div>

        {/* Carousel — images rounded 30px */}
        <div className="flex flex-row gap-5 overflow-x-auto pb-[75px] px-2 md:px-10 scrollbar-hide w-full justify-start md:justify-center">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[200px] h-[200px] md:w-[300px] md:h-[300px] relative rounded-figma overflow-hidden bg-body/10"
            >
              <Image
                src={`/images/gallery-${i}.png`}
                alt={`Œuvre ${i}`}
                fill
                className="object-cover"
                sizes="300px"
              />
            </div>
          ))}
        </div>

        {/* Title — What we do */}
        <div className="flex flex-col gap-10 w-full max-w-[1200px]">
          <h2 className="font-heading font-bold text-heading-1 text-center uppercase tracking-[-0.02em] text-headline">
            Ce que nous faisons
          </h2>
          <p className="font-body text-paragraph text-center text-body">
            Estampes artisanales, jolis dessins et créations uniques entre art et curiosité.
          </p>
          <div className="w-full h-px bg-divider" />
        </div>

        {/* What we do — 3 sections (template Figma) */}
        <div className="flex flex-col items-center gap-10 md:gap-20 w-full max-w-[1120px] py-10 md:py-[100px] px-4 md:px-10">
          {/* Section 1 */}
          <div className="flex flex-col items-center gap-10 md:gap-20">
            <span className="font-heading font-bold text-heading-1 uppercase text-headline">1</span>
            <div className="w-[145px] h-[145px] relative rounded-figma overflow-hidden bg-body/10 flex-shrink-0">
              <Image src="/images/gallery-1.png" alt="" fill className="object-cover" sizes="145px" />
            </div>
            <div className="flex flex-col justify-center items-center gap-6 max-w-[1120px]">
              <h3 className="font-heading font-bold text-heading-1 text-center uppercase tracking-[-0.02em] text-headline">
                Estampes artisanales
              </h3>
              <p className="font-body text-[16px] leading-[140%] text-center text-body max-w-[540px]">
                Créations à la main sur les pentes de la Croix-Rousse. Jolis dessins et univers singulier.
              </p>
            </div>
            <div className="w-full h-px bg-divider" />
          </div>

          {/* Section 2 */}
          <div className="flex flex-col items-center gap-10 md:gap-20">
            <span className="font-heading font-bold text-heading-1 uppercase text-headline">2</span>
            <div className="w-[145px] h-[145px] relative rounded-figma-sm overflow-hidden bg-body/10 flex-shrink-0">
              <Image src="/images/gallery-2.png" alt="" fill className="object-cover" sizes="145px" />
            </div>
            <div className="flex flex-col justify-center items-center gap-6">
              <h3 className="font-heading font-bold text-heading-1 text-center uppercase tracking-[-0.02em] text-headline">
                Taxidermiste de chimères
              </h3>
              <p className="font-body text-[16px] leading-[140%] text-center text-body max-w-[540px]">
                Créations uniques entre art et curiosité. Bienvenue dans l'antre.
              </p>
            </div>
            <div className="w-full h-px bg-divider" />
          </div>

          {/* Section 3 */}
          <div className="flex flex-col items-center gap-10 md:gap-20">
            <span className="font-heading font-bold text-heading-1 uppercase text-headline">3</span>
            <div className="w-[145px] h-[140px] relative rounded-figma overflow-hidden bg-body/10 flex-shrink-0">
              <Image
                src="/images/gallery-3.png"
                alt=""
                fill
                className="object-cover"
                sizes="145px"
              />
            </div>
            <div className="flex flex-col justify-center items-center gap-6">
              <h3 className="font-heading font-bold text-heading-1 text-center uppercase tracking-[-0.02em] text-headline">
                L'atelier & la galerie
              </h3>
              <p className="font-body text-[16px] leading-[140%] text-center text-body max-w-[540px]">
                Ouvert jeudi, vendredi et samedi 11h–19h. 63 montée de la Grande Côte, Lyon 1er.
              </p>
            </div>
            <div className="w-full h-px bg-divider" />
          </div>

          {/* Full-width image */}
          <div className="w-full max-w-[1500px] aspect-[1200/752] md:max-h-[940px] relative rounded-figma overflow-hidden bg-body/10">
            <Image
              src="/images/gallery-4.png"
              alt="Le Shopayado"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>

        {/* Work with us — CTA (template Figma) */}
        <section className="flex flex-col items-center py-[150px] md:py-[200px] px-4 md:px-[174px] gap-10 max-w-[1500px] mx-auto w-full">
          <div className="flex flex-col items-center gap-5 max-w-[740px]">
            <span className="font-heading font-bold text-caption uppercase tracking-[0.02em] text-muted">
              Passez nous voir
            </span>
            <h2 className="font-heading font-bold text-heading-2 text-center text-headline tracking-[-0.025em]">
              {ctaFinalTitle}
            </h2>
            <p className="font-body text-paragraph text-center text-body">
              {ctaFinalText}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-3 py-1.5 bg-accent rounded-button font-heading font-bold text-caption uppercase text-body"
            >
              <span className="w-1 h-1 rounded-full bg-link" />
              Nous contacter
            </Link>
          </div>
        </section>

        {/* Avis Google — compact */}
        <section className="border-t border-dividerLight py-16 px-4">
          <div className="max-w-[1200px] mx-auto">
            <p className="font-label text-label text-body mb-4">Avis Google</p>
            <div className="flex flex-wrap gap-4 justify-center">
              {GOOGLE_AVIS.slice(0, 3).map((avis) => (
                <a
                  key={avis.googleMapsUri}
                  href={avis.googleMapsUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-[320px] min-w-[320px] rounded-2xl bg-white border border-dividerLight p-4 hover:border-divider transition-colors"
                >
                  <p className="font-heading font-bold text-caption uppercase text-body mb-1">{avis.authorName}</p>
                  <p className="text-body/80 text-sm line-clamp-2">{avis.text}</p>
                  <span className="text-label text-muted mt-2 inline-block">Voir sur Google →</span>
                </a>
              ))}
            </div>
            <div className="text-center mt-6">
              <a
                href={GOOGLE_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label text-link underline"
              >
                Voir tous les avis sur Google
              </a>
            </div>
          </div>
        </section>

        {/* Ils en parlent — 2 colonnes */}
        <section className="border-t border-dividerLight py-16 px-4">
          <div className="max-w-[1200px] mx-auto">
            <p className="font-label text-label text-body mb-6">Ils en parlent</p>
            <div className="flex flex-row gap-5 flex-wrap">
              {MEDIAS.map((m) => (
                <a
                  key={m.name}
                  href={m.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading font-bold text-paragraph text-link underline hover:opacity-80"
                >
                  {m.name}
                </a>
              ))}
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}
