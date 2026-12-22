import { Separator } from "@/components/ui/separator";
import type { Dictionary } from "@/i18n/dictionaries";
import FeedbackCarousel from "../components/FeedbackCarousel";

export default function Feedback({ dict }: { dict: Dictionary["feedback"] }) {
    return (
        <section className="flex justify-center bg-background-secondary" id="feedback">
            <div className="max-w-[1280px] px-4 md:px-[118px] py-16">
                <div className="flex flex-col items-center gap-4 text-center mb-12">
                    <h2 className="text-3xl md:text-[42px] font-bold tracking-[1px]">{dict.title}</h2>
                    <div className="w-1/6 h-[3px] bg-primary">
                        <Separator />
                    </div>
                    <p className="text-lg max-w-2xl">{dict.subtitle}</p>
                </div>

                <FeedbackCarousel reviews={dict.reviews} labels={{ prev: dict.prev, next: dict.next }} />
            </div>
        </section>
    );
}
