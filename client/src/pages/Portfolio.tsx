import { Button } from "@/components/ui/button";
import { responsiveImg } from "@/lib/img";
import { Link } from "wouter";
import { Phone, ArrowRight } from "lucide-react";
import { PHONE_NUMBERS, COMPANY } from "@/lib/constants";
import { PhoneLink } from "@/components/PhoneLink";
import { PORTFOLIO_IMAGES } from "@/data/images";
import { useState } from "react";
import PageMeta from "@/components/PageMeta";
import { useLanguage } from "@/hooks/useLanguage";

const categories = ["All", ...Array.from(new Set(PORTFOLIO_IMAGES.map((item) => item.category)))];

export default function Portfolio() {
  const { t, localePath } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_IMAGES
      : PORTFOLIO_IMAGES.filter((item) => item.category === activeCategory);

  return (
    <div>
      <PageMeta
        title={`Portfolio — Our Work | ${COMPANY.shortName}`}
        description="Browse our portfolio of completed projects across Greater Boston. Kitchens, bathrooms, new construction, additions, decks, and more. 1,000+ projects completed."
      />
      {/* Hero Section */}
      <section className="bg-primary text-white py-10 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3 text-white/80">
            Portfolio
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">OUR WORK</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Browse our completed projects across the Greater Boston area. Quality
            craftsmanship you can see and trust.
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="group relative rounded-xl overflow-hidden cursor-pointer"
              >
                <img
                  {...responsiveImg(item.src, "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw")}
                  alt={item.alt}
                  className="w-full h-[200px] sm:h-[280px] object-cover"
                  loading={index < 8 ? undefined : "lazy"}
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div className="text-white">
                    <h3 className="text-lg font-bold leading-tight mb-1">
                      {item.alt}
                    </h3>
                    <p className="text-sm text-white/80">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              No projects found for this category.
            </p>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-10 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-white/90 max-w-xl mx-auto mb-8">
            Contact Innovate Building Inc today for a free consultation and
            estimate on your next home improvement project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PhoneLink tel={PHONE_NUMBERS.MAIN.tel}>
              <Button size="lg" variant="secondary" className="gap-2">
                <Phone className="h-5 w-5" />
                {PHONE_NUMBERS.MAIN.display}
              </Button>
            </PhoneLink>
            <Link href={localePath("/contact")}>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 bg-transparent border-white text-white hover:bg-white/10"
              >
                {t.cta.getFreeEstimate}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
