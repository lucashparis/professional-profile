import { useState, useMemo } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Portfolio() {
    const { t } = useTranslation();
    const [selectedItem, setSelectedItem] = useState<{ image: string; title: string } | null>(null);
    // null means "all categories"; a label is only valid in the language it was picked in.
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [isFading, setIsFading] = useState(false);
    const [showAll, setShowAll] = useState(false);

    const services = t("portfolio.items", { returnObjects: true }) as Array<{
        title: string;
        image: string;
        categories: string[];
    }>;

    const categories = useMemo(
        () => Array.from(new Set(services.flatMap(item => item.categories))),
        [services]
    );

    // After a language switch the previous label no longer exists: fall back to "all".
    const activeCategory =
        selectedCategory && categories.includes(selectedCategory) ? selectedCategory : null;

    const filteredServices = useMemo(() => {
        if (!activeCategory) return services;
        return services.filter(service => service.categories.includes(activeCategory));
    }, [activeCategory, services]);

    const visibleServices = useMemo(() => {
        return showAll ? filteredServices : filteredServices.slice(0, 8);
    }, [filteredServices, showAll]);

    const handleCategoryChange = (category: string | null) => {
        setIsFading(true);
        setTimeout(() => {
            setSelectedCategory(category);
            setShowAll(false);
            setIsFading(false);
        }, 300);
    };

    return (
        <section
            className="max-w-[1280px] mx-auto bg-no-repeat bg-cover bg-center px-4 py-16"
            id="portfolio"
        >
            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <h2 className="text-3xl md:text-[42px] font-bold tracking-[1px]">{t("portfolio.title")}</h2>
                <div className="w-1/6 h-[3px] bg-primary">
                    <Separator />
                </div>
                <p className="text-lg max-w-2xl">{t("portfolio.subtitle")}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-10">
                <Button
                    variant={activeCategory === null ? "default" : "outline"}
                    onClick={() => handleCategoryChange(null)}
                    className="capitalize cursor-pointer"
                >
                    {t("portfolio.categories.all")}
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
                {visibleServices.map(({ title, image, categories }, index) => (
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

            {filteredServices.length > 8 && (
                <div className="flex justify-center mt-8">
                    <Button
                        onClick={() => setShowAll(!showAll)}
                        variant="outline"
                        className="cursor-pointer"
                    >
                        {showAll ? t("portfolio.showLess") : t("portfolio.showMore")}
                    </Button>
                </div>
            )}

            <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
                <DialogContent className="p-0 sm:max-w-4xl" showCloseButton={false}>
                    <DialogTitle className="sr-only">{t("portfolio.dialogTitle")}</DialogTitle>
                    <DialogDescription className="sr-only">{selectedItem?.title}</DialogDescription>
                    <button
                        onClick={() => setSelectedItem(null)}
                        aria-label={t("portfolio.close")}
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
        </section>
    );
}
