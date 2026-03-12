import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-2 w-full">
      <div
        className="w-full max-w-[1500px] mx-auto px-4 md:px-10 flex flex-col items-start justify-end min-h-[320px] md:min-h-[400px] pt-[280px] md:pt-[400px] pb-5 px-[30px] rounded-t-figma bg-cover bg-center"
        style={{
          backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0) 0%, #4B4605 100%), url(/images/hero.png)",
        }}
      >
        <div className="flex flex-col items-center w-full gap-5">
          <span className="font-display text-[48px] md:text-[80px] lg:text-[117px] leading-[92%] tracking-[-0.03em] text-accentMuted">
            Le Shopayado
          </span>
          <div className="flex flex-row justify-between items-start w-full max-w-[1060px] gap-4">
            <span className="font-heading font-medium text-paragraph-lg text-accentMuted">
              Lyon 1er
            </span>
            <Link
              href="/contact"
              className="font-heading font-medium text-paragraph-lg text-accentMuted hover:opacity-90"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
