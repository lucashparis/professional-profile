import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Portfolio() {
    const { t, i18n } = useTranslation();
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState(t("portfolio.categories.all"));
    const [isFading, setIsFading] = useState(false);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        setSelectedCategory(t("portfolio.categories.all"));
    }, [i18n.language, t]);

    const services = t("portfolio.items", { returnObjects: true }) as Array<{
        title: string;
        image: string;
        categories: string[];
    }>;

    const categories = useMemo(() => {
        const all = services.flatMap(item => item.categories);
        return [t("portfolio.categories.all"), ...Array.from(new Set(all))];
    }, [services, t]);

    const filteredServices = useMemo(() => {
        if (selectedCategory === t("portfolio.categories.all")) return services;
        return services.filter(service => service.categories.includes(selectedCategory));
    }, [selectedCategory, services, t]);

    const visibleServices = useMemo(() => {
        return showAll ? filteredServices : filteredServices.slice(0, 8);
    }, [filteredServices, showAll]);

    const handleCategoryChange = (category: string) => {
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
                <h2 className="text-2xl font-semibold">{t("portfolio.title")}</h2>
                <div className="w-1/6 h-[3px] bg-primary">
                    <Separator />
                </div>
                <p className="text-lg max-w-2xl">{t("portfolio.subtitle")}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-10">
                {categories.map(category => (
                    <Button
                        key={category}
                        variant={selectedCategory === category ? "default" : "outline"}
                        onClick={() => handleCategoryChange(category)}
                        className="capitalize cursor-pointer"
                    >
                        {category}
                    </Button>
                ))}
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-4 gap-6 transition-opacity duration-300 ${isFading ? "opacity-0" : "opacity-100"}`}>
                {visibleServices.map(({ title, image, categories }, index) => (
                    <Card
                        key={index}
                        className="overflow-hidden cursor-pointer group p-0 shadow-xl/30"
                        onClick={() => setSelectedImage(image)}
                    >
                        <CardContent className="relative h-[240px] p-0">
                            <div className="relative w-full h-full overflow-hidden">
                                <Image
                                    src={image}
                                    alt={title}
                                    width={500}
                                    height={300}
                                    className="object-fill transition-transform duration-300 ease-in-out group-hover:scale-105"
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

            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
                <DialogContent className="p-0 sm:max-w-4xl" showCloseButton={false}>
                    <DialogTitle className="sr-only">{t("portfolio.dialogTitle")}</DialogTitle>
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="cursor-pointer absolute top-3 right-3 z-50 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {selectedImage && (
                        <div className="relative w-full h-[70vh] sm:h-[80vh]">
                            <Image
                                src={selectedImage}
                                alt={t("portfolio.imagePreview")}
                                fill
                                className="object-contain rounded"
                            />
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
}
