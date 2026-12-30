import albums from "@/content/albums.json";
import { HeroSection } from "@/components/hero/HeroSection";
import { BeforeAfterShowcase } from "@/components/sections/BeforeAfterShowcase";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { InstagramCarousel } from "@/components/sections/InstagramCarousel";
import { usePageMeta } from "@/hooks/use-page-meta";

export function GalleryPage() {
  usePageMeta({
    title: "Portfolio",
    description:
      "Browse detailing transformations, paint protection, vinyl wraps, and premium finishes completed at AK Wraps & Customs.",
  });

  return (
    <>
      <HeroSection
        page="gallery"
        title="Portfolio"
        description="Detailing transformations, paint protection, and premium finishes."
        badge="Our Work"
      />

      <nav aria-label="Project albums" className="container-padding mx-auto max-w-6xl pt-10">
        <h2 className="text-2xl font-semibold">Browse by vehicle make</h2>
        <div className="mt-4 flex flex-wrap gap-x-5">
          {albums.map(({id,name}) => <a key={id} className="py-3 text-sm text-accent hover:underline" href={`/gallery/brands/${id}/`}>{id === "commercial" ? "Commercial vehicles" : name}</a>)}
        </div>
      </nav>
      <PortfolioGrid showCta={false} enableFilter />

      <InstagramCarousel showHeading />

      <BeforeAfterShowcase />
    </>
  );
}
