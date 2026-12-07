import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import ProductCard from "@/components/home/ProductCard";
import ServicePanel from "@/components/home/ServicePanel";
import { featuredProducts } from "@/data/products";

export default function FeaturedCollection() {
  return (
    <section className="bg-white px-5 py-14 md:px-10 md:py-20 lg:px-[72px] lg:py-24">
      <div className="mx-auto max-w-content">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
            <div className="flex flex-col gap-3">
              <SectionLabel>Bộ sưu tập nổi bật</SectionLabel>
              <h2 className="font-heading text-[28px] leading-tight text-text-primary md:text-[36px]">
                Những tuyệt phẩm <em className="italic text-jade-deep">tuyển chọn</em>
              </h2>
            </div>
            <Link
              href="/bo-suu-tap"
              className="tap-target group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-jade-deep"
            >
              Xem tất cả
              <ArrowRight
                size={14}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 items-start gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 md:mt-16">
          <ServicePanel />
        </Reveal>
      </div>
    </section>
  );
}
