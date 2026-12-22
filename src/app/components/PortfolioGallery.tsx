"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

type Portfolio = Dictionary["portfolio"];

interface PortfolioGalleryProps {
    items: Portfolio["items"];
    labels: {
        all: string;
        showMore: string;
        showLess: string;
        dialogTitle: string;
        close: string;
    };
}

export default function PortfolioGallery({ items, labels }: PortfolioGalleryProps) {
    const [selectedItem, setSelectedItem] = useState<{ image: string; title: string } | null>(null);
    // null means "all categories".
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [isFading, setIsFading] = useState(false);
    const [showAll, setShowAll] = useState(false);

    const categories = useMemo(
        () => Array.from(new Set(items.flatMap(item => item.categories))),
        [items]
    );

    const filteredItems = useMemo(() => {
        if (!activeCategory) return items;
        return items.filter(item => item.categories.includes(activeCategory));
    }, [activeCategory, items]);

    const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 8);

    const handleCategoryChange = (category: string | null) => {
        setIsFading(true);
        setTimeout(() => {
            setActiveCategory(category);
            setShowAll(false);
            setIsFading(false);
        }, 300);
    };

    return (
        <>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
                <Button
                    variant={activeCategory === null ? "default" : "outline"}
                    onClick={() => handleCategoryChange(null)}
                    className="capitalize cursor-pointer"
                >
                    {labels.all}
                </Button>
                {categories.map(category => (
                    <Button
                        key={category}
                        variant={activeCategory === category ? "default" : "outline"}
                        onClick={() => handleCategoryChange(category)}
                        className="capitalize cursor-pointer"
                    >
                        {category}
                    </Button>
                ))}
            </div>

            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-opacity duration-300 ${isFading ? "opacity-0" : "opacity-100"}`}>
                {visibleItems.map(({ title, image, categories }, index) => (
                    <Card
                        key={index}
                        className="overflow-hidden cursor-pointer group p-0 shadow-xl/30"
                        onClick={() => setSelectedItem({ image, title })}
                    >
                        <CardContent className="relative h-[240px] p-0">
                            <div className="relative w-full h-full overflow-hidden">
                                <Image
                                    src={image}
                                    alt={title}
                                    fill
                                    sizes="(min-width: 1280px) 294px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                    className="object-cover object-top transition-transform duration-300 ease-in-out group-hover:scale-105"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-primary dark:bg-background text-white p-3 z-10">
                                    <h3 className="text-md font-semibold">{title}</h3>
                                    <p className="text-sm opacity-90 whitespace-nowrap overflow-hidden text-ellipsis">
                                        {categories.join(", ")}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredItems.length > 8 && (
                <div className="flex justify-center mt-8">
                    <Button
                        onClick={() => setShowAll(!showAll)}
                        variant="outline"
                        className="cursor-pointer"
                    >
                        {showAll ? labels.showLess : labels.showMore}
                    </Button>
                </div>
            )}

            <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
                <DialogContent className="p-0 sm:max-w-4xl" showCloseButton={false}>
                    <DialogTitle className="sr-only">{labels.dialogTitle}</DialogTitle>
                    <DialogDescription className="sr-only">{selectedItem?.title}</DialogDescription>
                    <button
                        onClick={() => setSelectedItem(null)}
                        aria-label={labels.close}
                        className="cursor-pointer absolute top-3 right-3 z-50 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>

                    {selectedItem && (
                        <div className="relative w-full h-[70vh] sm:h-[80vh]">
                            <Image
                                src={selectedItem.image}
                                alt={selectedItem.title}
                                fill
                                sizes="(min-width: 896px) 896px, 100vw"
                                className="object-contain rounded"
                            />
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
