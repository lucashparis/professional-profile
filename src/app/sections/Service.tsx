import { Button } from "@/components/ui/button";
import {
    Database,
    Smartphone,
    Users,
    ArrowUpRight,
    ChartBar,
    Server,
    MonitorSmartphone,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { scrollToSection } from "@/utils/scrollToSection";
import { useTranslation } from "react-i18next";

const iconMap: Record<number, any> = {
    0: MonitorSmartphone,
    1: Server,
    2: Smartphone,
    3: Users,
    4: Database,
    5: ChartBar,
};

export default function ServicesSection() {
    const { t } = useTranslation();
    const services = t("services.items", { returnObjects: true }) as Array<any>;

    return (
        <section
            className="flex justify-center"
            id="services"
            style={{ backgroundColor: "#e54c4c14" }}
        >
            <div className="max-w-[1280px] px-4 md:px-[118px] bg-no-repeat bg-cover bg-center py-16">
                <div className="flex flex-col items-center gap-4 text-center mb-12">
                    <h6 className="text-2xl font-semibold">{t("services.title")}</h6>
                    <div className="w-1/6 h-[3px] bg-primary">
                        <Separator />
                    </div>
                    <p className="text-slate-500 text-lg max-w-2xl">
                        {t("services.subtitle")}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((item, index) => {
                        const Icon = iconMap[index];
                        return (
                            <Card key={index} className="flex flex-col">
                                <CardHeader className="space-y-2">
                                    <Icon className="w-8 h-8 text-primary" />
                                    <CardTitle>{item.title}</CardTitle>
                                    <CardDescription>{item.description}</CardDescription>
                                </CardHeader>

                                <CardContent className="flex-1">
                                    <p className="text-slate-600">{item.content}</p>
                                </CardContent>

                                <CardFooter>
                                    <Button
                                        variant="link"
                                        className="!p-0 gap-1 cursor-pointer"
                                        onClick={() => scrollToSection("portfolio")}
                                    >
                                        {item.cta}
                                        <ArrowUpRight className="w-4 h-4" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}