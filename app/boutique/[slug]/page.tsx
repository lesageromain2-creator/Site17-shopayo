import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const OEUVRES: Record<string, { title: string; image: string; description: string }> = {
  "oeuvre-1": { title: "Œuvre 1", image: "/images/gallery-1.png", description: "Estampe artisanale, création unique." },
  "oeuvre-2": { title: "Œuvre 2", image: "/images/gallery-2.png", description: "Estampe artisanale, création unique." },
  "oeuvre-3": { title: "Œuvre 3", image: "/images/gallery-3.png", description: "Estampe artisanale, création unique." },
  "oeuvre-4": { title: "Œuvre 4", image: "/images/gallery-4.png", description: "Estampe artisanale, création unique." },
  "oeuvre-5": { title: "Œuvre 5", image: "/images/gallery-5.png", description: "Estampe artisanale, création unique." },
  "oeuvre-6": { title: "Œuvre 6", image: "/images/gallery-6.png", description: "Estampe artisanale, création unique." },
};

export default function OeuvrePage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const oeuvre = OEUVRES[slug];
  if (!oeuvre) notFound();
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-16 md:pt-[126px] pb-20">
      <Link href="/boutique" className="font-body text-paragraph text-link hover:underline mb-6 inline-block">
        ← Boutique
      </Link>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative aspect-[4/5] rounded-figma overflow-hidden bg-body/10">
          <Image src={oeuvre.image} alt={oeuvre.title} fill className="object-cover" sizes="50vw" />
        </div>
        <div>
          <h1 className="font-heading font-bold text-heading-2 uppercase tracking-[-0.02em] text-headline mb-4">
            {oeuvre.title}
          </h1>
          <p className="font-body text-paragraph text-body mb-6">{oeuvre.description}</p>
          <p className="font-body text-label text-muted mb-6">Pour toute demande d&apos;achat, contactez-nous.</p>
          <Link
            href="/contact"
            className="inline-flex justify-center items-center px-3 py-1.5 bg-accent rounded-button font-heading font-bold text-caption uppercase text-body"
          >
            Nous contacter pour acheter
          </Link>
        </div>
      </div>
    </div>
  );
}
