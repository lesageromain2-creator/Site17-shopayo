import Image from "next/image";
import Link from "next/link";

export default function AProposPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-16 md:pt-[126px] pb-20">
      <h1 className="font-heading font-bold text-[36px] md:text-[50px] uppercase tracking-[-0.02em] text-headline mb-8">
        Le Shopayado — atelier & galerie à Lyon
      </h1>
      <div className="grid md:grid-cols-2 gap-8 md:gap-5 items-center">
        <div className="relative aspect-[4/3] rounded-figma overflow-hidden bg-body/10">
          <Image
            src="/images/about.png"
            alt="Atelier Le Shopayado"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-body text-paragraph text-body leading-[140%]">
            Atelier et galerie sur les pentes de la Croix-Rousse. Estampes artisanales, jolis dessins, univers singulier.
          </p>
          <p className="font-body text-paragraph text-body leading-[140%]">
            Taxidermiste de chimères : créations uniques entre art et curiosité. Ouvert jeudi, vendredi et samedi 11h–19h. Bienvenue dans l&apos;antre.
          </p>
        </div>
      </div>
      <div className="mt-12 p-6 rounded-figma border border-divider bg-white">
        <p className="font-heading font-bold text-caption uppercase text-body mb-2">Adresse & horaires</p>
        <p className="font-body text-paragraph text-body">63 montée de la Grande Côte, 69001 Lyon</p>
        <p className="font-body text-paragraph text-body">Jeudi–Samedi 11h–19h</p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 mt-4 px-3 py-1.5 bg-accent rounded-button font-heading font-bold text-caption uppercase text-body w-fit"
        >
          Nous contacter
        </Link>
      </div>
    </div>
  );
}
