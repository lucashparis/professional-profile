"use client";

import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Dictionary } from "@/i18n/dictionaries";

const AUTOPLAY_MS = 10000;
const FADE_MS = 500;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
    const mql = window.matchMedia(reducedMotionQuery);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
};
const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;
const getServerReducedMotion = () => false;

interface FeedbackCarouselProps {
    reviews: Dictionary["feedback"]["reviews"];
    labels: { prev: string; next: string };
}

export default function FeedbackCarousel({ reviews, labels }: FeedbackCarouselProps) {
    const [index, setIndex] = useState(0);
    const [fade, setFade] = useState(true);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const fadeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getServerReducedMotion);
    const total = reviews.length;
    const autoplay = !reducedMotion && !hovered && !focused;

    const go = (step: 1 | -1) => {
        if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
        setFade(false);
        fadeTimeoutRef.current = setTimeout(() => {
            setIndex((prev) => (prev + step + total) % total);
            setFade(true);
        }, reducedMotion ? 0 : FADE_MS);
    };

    const onTick = useEffectEvent(() => go(1));

    // Restart the countdown after every slide change, so a manual step gets a full interval.
    useEffect(() => {
        if (!autoplay) return;
        const id = setInterval(onTick, AUTOPLAY_MS);
        return () => clearInterval(id);
    }, [autoplay, index]);

    useEffect(() => () => {
        if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
    }, []);

    const currentFeedback = reviews[index % total];

    return (
        <Card
            className="w-full max-w-3xl mx-auto flex flex-col items-center gap-6 p-6 border rounded-lg shadow-xl min-h-[400px]"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
            }}
        >
            <div
                // Announce slide changes only when they are not automatic.
                aria-live={autoplay ? "off" : "polite"}
                className={`flex flex-col items-center w-full mt-4 transition-all duration-500 ease-in-out motion-reduce:transition-none ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
            >
                <div className="relative w-12 h-12 mb-2">
                    <Image
                        src={currentFeedback.image}
                        alt=""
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
                <Button variant="default" onClick={() => go(-1)} className="capitalize cursor-pointer">{labels.prev}</Button>
                <span className="font-medium">{index + 1} / {total}</span>
                <Button variant="default" onClick={() => go(1)} className="capitalize cursor-pointer">{labels.next}</Button>
            </div>
        </Card>
    );
}
