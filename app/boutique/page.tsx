import Image from "next/image";
import Link from "next/link";

const OEUVRES = [
  { id: "1", title: "Œuvre 1", slug: "oeuvre-1", image: "/images/gallery-1.png" },
  { id: "2", title: "Œuvre 2", slug: "oeuvre-2", image: "/images/gallery-2.png" },
  { id: "3", title: "Œuvre 3", slug: "oeuvre-3", image: "/images/gallery-3.png" },
  { id: "4", title: "Œuvre 4", slug: "oeuvre-4", image: "/images/gallery-4.png" },
  { id: "5", title: "Œuvre 5", slug: "oeuvre-5", image: "/images/gallery-5.png" },
  { id: "6", title: "Œuvre 6", slug: "oeuvre-6", image: "/images/gallery-6.png" },
];

export default function BoutiquePage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-16 md:pt-[126px] pb-[100px]">
      <p className="font-heading font-bold text-caption uppercase tracking-[0.02em] text-muted mb-4">
        Œuvres & créations
      </p>
      <p className="font-body text-paragraph text-body mb-10">
        Estampes artisanales et créations uniques. Contactez-nous pour l&apos;achat.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-[60px_20px]">
        {OEUVRES.map((o) => (
          <Link key={o.id} href={`/boutique/${o.slug}`} className="group flex flex-col gap-[15px]">
            <div className="flex flex-row items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-body/30 flex-shrink-0" />
              <span className="font-heading font-bold text-caption-lg uppercase text-body">{o.title}</span>
              <span className="font-heading font-bold text-heading-4 text-body/60 ml-auto">Voir détails</span>
            </div>
            <div className="aspect-[330/318] relative overflow-hidden rounded-figma bg-body/10 flex-1">
              <Image
                src={o.image}
                alt={o.title}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 330px"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
