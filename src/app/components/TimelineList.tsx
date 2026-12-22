"use client";

import { useState } from "react";
import { Check, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Dictionary } from "@/i18n/dictionaries";

type Timeline = Dictionary["timeline"];

interface TimelineListProps {
    experiences: Timeline["experiences"];
    labels: Timeline["button"];
}

export default function TimelineList({ experiences, labels }: TimelineListProps) {
    const [expandedIndexes, setExpandedIndexes] = useState<{ [key: number]: boolean }>({});
    const [showAllExperiences, setShowAllExperiences] = useState(false);

    const visibleExperiences = showAllExperiences ? experiences : experiences.slice(0, 4);

    function toggleExpand(index: number) {
        setExpandedIndexes((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    }

    return (
        <>
            <div className="relative">
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-300 transform -translate-x-1/2" />

                <div className="flex flex-col gap-6 md:gap-0">
                    {visibleExperiences.map((exp, idx) => {
                        const isExpanded = expandedIndexes[idx];
                        const descriptionToShow = isExpanded ? exp.description : exp.description.slice(0, 3);
                        // Zig-zag on wide screens: the first card sits on the right.
                        const isLeft = idx % 2 === 1;

                        return (
                            <div
                                key={idx}
                                className={`relative md:w-1/2 ${isLeft ? "md:self-start" : "md:self-end"}`}
                            >
                                <div
                                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 z-30 p-1 rounded-full border border-slate-300 ${isLeft ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
                                        }`}
                                >
                                    <Circle className="w-4 h-4 text-primary" />
                                </div>

                                <Card className={`shadow-md border border-slate-200 rounded-lg p-6 relative z-20 gap-2 ${isLeft ? "md:mr-6" : "md:ml-6"}`}>
                                    <h3 className="text-lg font-semibold">{exp.title}</h3>
                                    <p className="text-sm mb-2">{exp.company}</p>

                                    {descriptionToShow.map((topic, i) => (
                                        <div key={i} className="flex items-start gap-2 mb-1">
                                            <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                                            <p className="text-sm">{topic}</p>
                                        </div>
                                    ))}

                                    {exp.description.length > 3 && (
                                        <Button
                                            variant="link"
                                            size="sm"
                                            onClick={() => toggleExpand(idx)}
                                            className="cursor-pointer mt-2 text-primary underline p-0"
                                        >
                                            {isExpanded ? labels.collapse : labels.expand}
                                        </Button>
                                    )}
                                </Card>

                                <div className={`mt-2 text-primary text-sm font-semibold ${isLeft ? "text-left" : "text-right"}`}>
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
                        {showAllExperiences ? labels.showLess : labels.showMore}
                    </Button>
                </div>
            )}
        </>
    );
}
