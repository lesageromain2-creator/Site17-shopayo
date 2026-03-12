import Image from "next/image";

const GALLERY_IMAGES = [
  "/images/gallery-1.png",
  "/images/gallery-2.png",
  "/images/gallery-3.png",
  "/images/gallery-4.png",
  "/images/gallery-5.png",
  "/images/gallery-6.png",
  "/images/hero.png",
  "/images/about.png",
];

export default function GaleriePage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-16 md:pt-[126px] md:pb-20">
      <h1 className="font-heading font-bold text-[36px] md:text-[45px] lg:text-[50px] uppercase tracking-[-0.02em] text-headline mb-4">
        Galerie
      </h1>
      <p className="font-body text-paragraph text-body mb-10">Un aperçu de l&apos;atelier et des créations.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
        {GALLERY_IMAGES.map((src, i) => (
          <div key={i} className="aspect-square relative overflow-hidden rounded-figma bg-body/10">
            <Image
              src={src}
              alt={`Galerie ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
