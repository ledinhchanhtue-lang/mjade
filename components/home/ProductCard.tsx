import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import AvailabilityBadge from "@/components/product/AvailabilityBadge";

type ProductCardProps = {
  product: Product;
  showAvailability?: boolean;
};

/**
 * Thẻ sản phẩm chuẩn dùng chung (trang chủ, bộ sưu tập, tìm kiếm, sản phẩm liên quan).
 * Ảnh 4:5 trên nền beige, chữ nằm dưới ảnh trên nền trang — các thẻ cao bằng nhau
 * nhờ tên luôn chiếm đúng 2 dòng, không bị kéo giãn theo phần tử bên cạnh.
 */
export default function ProductCard({ product, showAvailability = false }: ProductCardProps) {
  return (
    <article className="group">
      <Link href={`/san-pham/${product.slug}`} className="block" aria-label={product.name}>
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-background-warm">
          <Image
            src={product.thumbnail}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
        <div className="flex flex-col gap-2 pt-4">
          <h3 className="line-clamp-2 min-h-[2.7em] font-heading text-[15px] leading-[1.35] text-text-primary transition-colors group-hover:text-jade-deep md:text-[17px]">
            {product.shortName.replace(/\n+/g, " ")}
          </h3>
          <p className="text-[12px] font-medium tracking-[0.06em] text-accent-warm md:text-[13px]">
            {formatPrice(product)}
          </p>
          {showAvailability ? <AvailabilityBadge availability={product.availability} /> : null}
        </div>
      </Link>
    </article>
  );
}
