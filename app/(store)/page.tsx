import { BANNERS, CATEGORIES, PRODUCTS, TESTIMONIALS } from "@/lib/data";
import { Hero } from "@/components/home/hero";
import { CategoryStrip } from "@/components/home/category-strip";
import { ProductRail } from "@/components/home/product-rail";
import { FeaturedCollection } from "@/components/home/featured-collection";
import { BrandStory } from "@/components/home/brand-story";
import { WhyChoose } from "@/components/home/why-choose";
import { Testimonials } from "@/components/home/testimonials";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { Newsletter } from "@/components/layout/newsletter";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export default function HomePage() {
  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 4);
  const trending = PRODUCTS.filter((p) => p.trending).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <>
      <Hero banner={BANNERS[0]} />

      <FeaturedCollection />

      {/* New Arrivals */}
      <section className="container-luxe py-16 md:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Just In"
            title="New Arrivals"
            href="/products?sort=newest"
            className="mb-10"
          />
        </Reveal>
        <ProductRail products={newArrivals} />
      </section>

      {/* Categories */}
      <section className="container-luxe py-16 md:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Explore"
            title="Shop by Category"
            align="center"
            className="mb-12"
          />
        </Reveal>
        <CategoryStrip categories={CATEGORIES} />
      </section>

      {/* Trending */}
      <section className="bg-muted">
        <div className="container-luxe py-16 md:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Moving Fast"
              title="Trending Now"
              href="/products?sort=popular"
              className="mb-10"
            />
          </Reveal>
          <ProductRail products={trending} />
        </div>
      </section>

      <BrandStory />

      {/* Best Sellers */}
      <section className="container-luxe py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Icons"
            title="Best Sellers"
            href="/products?sort=best-selling"
            className="mb-10"
          />
        </Reveal>
        <ProductRail products={bestSellers} />
      </section>

      <WhyChoose />
      <Testimonials items={TESTIMONIALS} />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}
