import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";
import EditorialButton from "@/components/ui/EditorialButton";
import Reveal from "@/components/ui/Reveal";
import { limitedPieces } from "@/data/products";

/**
 * Bộ sưu tập giới hạn: tiêu đề + nút ở trên, 4 món độc bản trên 1 hàng (2×2 ở mobile),
 * tên + giá hiện trên ảnh để khách biết món nào là gì. Gọn trong một màn hình.
 */
export default function LimitedCollection() {
  return (
    <section className="bg-background-warm px-5 py-14 md:px-10 md:py-20 lg:px-[72px] lg:py-24">
      <div className="mx-auto max-w-content">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
            <div className="flex max-w-xl flex-col gap-3">
              <SectionLabel>Bộ sưu tập giới hạn</SectionLabel>
              <h2 className="font-heading text-[28px] leading-tight text-text-primary md:text-[36px]">
                Hiếm có. Độc bản. <em className="italic text-jade-deep">Dành riêng cho bạn.</em>
              </h2>
            </div>
            <EditorialButton href="/bo-suu-tap-gioi-han">Xem bộ sưu tập</EditorialButton>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4 lg:gap-6">
          {limitedPieces.map((piece, index) => (
            <Reveal key={piece.id} delay={index * 80}>
              <Link
                href={`/san-pham/${piece.slug}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-text-primary"
              >
                <Image
                  src={piece.image}
                  alt={piece.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pb-4 pt-12">
                  <p className="line-clamp-2 font-heading text-[14px] leading-snug text-white md:text-[16px]">
                    {piece.name}
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.06em] text-accent-warm md:text-[12px]">
                    {piece.price}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
