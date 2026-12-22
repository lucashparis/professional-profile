import type { Dictionary } from "@/i18n/dictionaries";
import TimelineList from "../components/TimelineList";

export default function TimelineSection({ dict }: { dict: Dictionary["timeline"] }) {
    return (
        <section id="experience" className="max-w-[1280px] mx-auto px-4 py-20">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-[42px] font-bold tracking-[1px] uppercase">{dict.title}</h2>
                <p className="mt-2">{dict.subtitle}</p>
            </div>

            <TimelineList experiences={dict.experiences} labels={dict.button} />
        </section>
    );
}
