import { useEffect, useRef, useState } from "react";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";

export default function Feedback() {
    const { t } = useTranslation();
    const feedbacks = t("feedback.reviews", { returnObjects: true }) as Array<{
        professional: string;
        image: string;
        role: string;
        date: string;
        comment: string;
    }>;

    const [index, setIndex] = useState(0);
    const [fade, setFade] = useState(true);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const total = feedbacks.length;

    const clearExistingInterval = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
    };

    const startAutoPlay = () => {
        clearExistingInterval();
        intervalRef.current = setInterval(goNext, 10000);
    };

    const goPrev = () => {
        setFade(false);
        setTimeout(() => {
            setIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
            setFade(true);
        }, 500);
        startAutoPlay();
    };

    const goNext = () => {
        setFade(false);
        setTimeout(() => {
            setIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
            setFade(true);
        }, 500);
        startAutoPlay();
    };

    useEffect(() => {
        startAutoPlay();
        return clearExistingInterval;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const currentFeedback = feedbacks[index];

    return (
        <section className="flex justify-center bg-background-secondary" id="feedback">
            <div className="max-w-[1280px] px-4 md:px-[118px] py-16">
                <div className="flex flex-col items-center gap-4 text-center mb-12">
                    <h2 className="text-3xl md:text-[42px] font-bold tracking-[1px]">{t("feedback.title")}</h2>
                    <div className="w-1/6 h-[3px] bg-primary">
                        <Separator />
                    </div>
                    <p className="text-lg max-w-2xl">{t("feedback.subtitle")}</p>
                </div>

                <Card className="w-full max-w-3xl mx-auto flex flex-col items-center gap-6 p-6 border rounded-lg shadow-xl min-h-[400px]">
                    <div className={`flex flex-col items-center w-full mt-4 transition-all duration-500 ease-in-out ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                        <div className="relative w-12 h-12 mb-2">
                            <Image
                                src={currentFeedback.image}
                                alt="foto de perfil"
                                fill
                                sizes="48px"
                                className="rounded-full object-cover"
                            />
                        </div>
                        <p className="font-semibold">{currentFeedback.professional}</p>
                        <p className="text-sm">{currentFeedback.role} - {currentFeedback.date}</p>
                        <p className="text-lg italic whitespace-pre-line mt-6 text-center">{currentFeedback.comment}</p>
                    </div>

                    <div className="flex items-center justify-between w-full mt-6">
                        <Button variant="default" onClick={goPrev} className="capitalize cursor-pointer">{t("feedback.prev")}</Button>
                        <span className="font-medium">{index + 1} / {total}</span>
                        <Button variant="default" onClick={goNext} className="capitalize cursor-pointer">{t("feedback.next")}</Button>
                    </div>
                </Card>
            </div>
        </section>
    );
}
