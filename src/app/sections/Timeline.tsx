import { useState } from "react";
import { Check, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

export default function TimelineSection() {
    const { t } = useTranslation();
    const [expandedIndexes, setExpandedIndexes] = useState<{ [key: number]: boolean }>({});
    const [showAllExperiences, setShowAllExperiences] = useState(false);

    const experiences = t("timeline.experiences", { returnObjects: true }) as {
        date: string;
        title: string;
        company: string;
        description: string[];
        side: "left" | "right";
    }[];

    const visibleExperiences = showAllExperiences ? experiences : experiences.slice(0, 4);

    function toggleExpand(index: number) {
        setExpandedIndexes((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    }

    return (
        <section id="experience" className="max-w-[1280px] mx-auto px-4 py-20">
            <div className="text-center mb-12">
                <h6 className="text-2xl font-semibold uppercase">{t("timeline.title")}</h6>
                <p className="text-slate-500 mt-2">{t("timeline.subtitle")}</p>
            </div>

            <div className="relative">
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-300 transform -translate-x-1/2" />

                <div className="flex flex-col gap-6 md:gap-0">
                    {visibleExperiences.map((exp, idx) => {
                        const isExpanded = expandedIndexes[idx];
                        const descriptionToShow = isExpanded ? exp.description : exp.description.slice(0, 3);

                        return (
                            <div
                                key={idx}
                                className={`relative md:w-1/2 ${exp.side === "left" ? "md:self-start" : "md:self-end"}`}
                            >
                                <div
                                    className={`absolute top-1/2 -translate-y-1/2 z-30 bg-white p-1 rounded-full border border-slate-300 ${exp.side === "left" ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
                                        }`}
                                >
                                    <Circle className="w-4 h-4 text-primary" />
                                </div>

                                <div
                                    className={`bg-white shadow-md border border-slate-200 rounded-lg p-6 relative z-20 ${exp.side === "left" ? "md:mr-6" : "md:ml-6"
                                        }`}
                                >
                                    <h4 className="text-lg font-semibold">{exp.title}</h4>
                                    <p className="text-sm text-slate-500 mb-2">{exp.company}</p>

                                    {descriptionToShow.map((topic, i) => (
                                        <div key={i} className="flex items-start gap-2 mb-1">
                                            <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                                            <p className="text-slate-600 text-sm">{topic}</p>
                                        </div>
                                    ))}

                                    {exp.description.length > 3 && (
                                        <Button
                                            variant="link"
                                            size="sm"
                                            onClick={() => toggleExpand(idx)}
                                            className="cursor-pointer mt-2 text-primary underline p-0"
                                        >
                                            {isExpanded ? t("timeline.button.collapse") : t("timeline.button.expand")}
                                        </Button>
                                    )}
                                </div>

                                <div
                                    className={`mt-2 text-primary text-sm font-semibold ${exp.side === "left" ? "text-left" : "text-right"
                                        }`}
                                >
                                    {exp.date}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {experiences.length > 4 && (
                <div className="mt-8 flex justify-center">
                    <Button
                        onClick={() => setShowAllExperiences(!showAllExperiences)}
                        className="font-medium border border-primary rounded hover:bg-primary hover:text-white transition cursor-pointer"
                    >
                        {showAllExperiences ? t("timeline.button.showLess") : t("timeline.button.showMore")}
                    </Button>
                </div>
            )}
        </section>
    );
}
