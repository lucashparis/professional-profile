import { Separator } from "@/components/ui/separator";
import type { Dictionary } from "@/i18n/dictionaries";
import PortfolioGallery from "../components/PortfolioGallery";

export default function Portfolio({ dict }: { dict: Dictionary["portfolio"] }) {
    return (
        <section
            className="max-w-[1280px] mx-auto px-4 py-16"
            id="portfolio"
        >
            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <h2 className="text-3xl md:text-[42px] font-bold tracking-[1px]">{dict.title}</h2>
                <div className="w-1/6 h-[3px] bg-primary">
                    <Separator />
                </div>
                <p className="text-lg max-w-2xl">{dict.subtitle}</p>
            </div>

            <PortfolioGallery
                items={dict.items}
                labels={{
                    all: dict.categories.all,
                    showMore: dict.showMore,
                    showLess: dict.showLess,
                    dialogTitle: dict.dialogTitle,
                    close: dict.close,
                }}
            />
        </section>
    );
}
