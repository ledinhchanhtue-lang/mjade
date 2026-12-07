import Image from "next/image";
import { Check } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import EditorialButton from "@/components/ui/EditorialButton";
import Reveal from "@/components/ui/Reveal";
import { certificationChecklist } from "@/data/services";
import { storyBlock, certificationBlock, type HomeBlock } from "@/data/home";

/**
 * Hai khối editorial so le, mỗi khối chiếm trọn một hàng: ảnh một nửa, chữ một nửa.
 * (Trước đây hai khối đứng cạnh nhau và mỗi khối lại chia đôi, nên cột chữ chỉ còn ~25%
 * chiều ngang và tiêu đề rớt từng chữ.)
 */
function EditorialRow({
  block,
  reverse,
  tone,
  imageAspect,
  children,
}: {
  block: HomeBlock;
  reverse?: boolean;
  tone: "warm" | "white";
  imageAspect: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`grid grid-cols-1 items-stretch lg:grid-cols-2 ${
        tone === "warm" ? "bg-background-warm" : "bg-white"
      }`}
    >
      <Reveal
        className={`relative w-full ${imageAspect} lg:aspect-auto lg:min-h-[620px] ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={block.image}
          alt={block.imageAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </Reveal>

      <div className="flex items-center px-5 py-14 sm:px-8 md:px-12 md:py-16 lg:px-[72px] lg:py-20 xl:px-24">
        <Reveal delay={120} className="flex max-w-[520px] flex-col gap-6">
          <SectionLabel>{block.eyebrow}</SectionLabel>
          <h2 className="font-heading text-[30px] leading-[1.15] text-text-primary text-balance md:text-[38px] xl:text-[44px]">
            {block.titleLine1.trim()}
            {block.titleLine2.trim() ? (
              <>
                <br />
                <em
                  className={`italic text-jade-deep ${
                    block.titleLine2.trim().length > 26 ? "text-[0.74em] leading-[1.25]" : ""
                  }`}
                >
                  {block.titleLine2.trim()}
                </em>
              </>
            ) : null}
          </h2>
          <p className="whitespace-pre-line text-[14px] leading-[1.8] text-text-secondary md:text-[15px]">
            {block.body.trim()}
          </p>
          {children}
          <EditorialButton href={block.ctaHref} variant="text" className="mt-2">
            {block.ctaLabel}
          </EditorialButton>
        </Reveal>
      </div>
    </div>
  );
}

export default function StoryCertification() {
  return (
    <section className="w-full">
      <EditorialRow block={storyBlock} tone="warm" imageAspect="aspect-[4/5] sm:aspect-[4/3]" />
      <EditorialRow
        block={certificationBlock}
        tone="white"
        reverse
        imageAspect="aspect-[4/5] sm:aspect-[4/3]"
      >
        {certificationChecklist.length > 0 ? (
          <ul className="flex flex-col gap-3 border-t border-border pt-6">
            {certificationChecklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[13px] leading-relaxed text-text-secondary md:text-[14px]"
              >
                <Check size={16} strokeWidth={1.6} className="mt-1 flex-none text-jade-deep" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </EditorialRow>
    </section>
  );
}
