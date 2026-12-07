import { UserRound, ShieldCheck } from "lucide-react";
import EditorialButton from "@/components/ui/EditorialButton";
import { servicePanels } from "@/data/services";

const icons = {
  user: UserRound,
  shield: ShieldCheck,
};

/** 2 ô dịch vụ (Khám Ngọc / Kiểm định) xếp ngang dưới lưới sản phẩm nổi bật. */
export default function ServicePanel() {
  return (
    <div className="grid grid-cols-1 border border-border md:grid-cols-2 md:divide-x md:divide-border">
      {servicePanels.map((panel, i) => {
        const Icon = icons[panel.icon];
        return (
          <div
            key={panel.title}
            className={`flex gap-5 bg-background-warm/60 px-6 py-8 md:px-10 md:py-10 ${
              i > 0 ? "border-t border-border md:border-t-0" : ""
            }`}
          >
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-jade-deep/30 text-jade-deep">
              <Icon size={20} strokeWidth={1.3} />
            </span>
            <div className="flex flex-col gap-2.5">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-text-primary">
                {panel.title}
              </p>
              <p className="max-w-md text-[13px] leading-relaxed text-text-secondary md:text-[14px]">
                {panel.description}
              </p>
              <EditorialButton href={panel.href} variant="text" className="mt-1">
                {panel.linkLabel}
              </EditorialButton>
            </div>
          </div>
        );
      })}
    </div>
  );
}
