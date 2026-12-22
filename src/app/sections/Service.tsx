import { Button } from "@/components/ui/button";
import {
    Database,
    Smartphone,
    Users,
    ArrowUpRight,
    ChartBar,
    Server,
    MonitorSmartphone,
    type LucideIcon,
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
import type { Dictionary } from "@/i18n/dictionaries";

/** Icon of each service, in the order of `services.items`. */
const ICONS: LucideIcon[] = [MonitorSmartphone, Server, Smartphone, Users, Database, ChartBar];

export default function ServicesSection({ dict }: { dict: Dictionary["services"] }) {
    return (
        <section
            className="flex justify-center bg-background-secondary"
            id="services"
        >
            <div className="max-w-[1280px] px-4 md:px-[118px] py-16">
                <div className="flex flex-col items-center gap-4 text-center mb-12">
                    <h2 className="text-3xl md:text-[42px] font-bold tracking-[1px]">{dict.title}</h2>
                    <div className="w-1/6 h-[3px] bg-primary">
                        <Separator />
                    </div>
                    <p className="text-lg max-w-2xl">
                        {dict.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {dict.items.map((item, index) => {
                        const Icon = ICONS[index % ICONS.length];
                        return (
                            <Card key={index} className="flex flex-col">
                                <CardHeader className="space-y-2">
                                    <Icon className="w-8 h-8 text-primary" />
                                    <CardTitle>{item.title}</CardTitle>
                                    <CardDescription>{item.description}</CardDescription>
                                </CardHeader>

                                <CardContent className="flex-1">
                                    <p>{item.content}</p>
                                </CardContent>

                                <CardFooter>
                                    <Button asChild variant="link" className="!p-0 gap-1 cursor-pointer">
                                        <a href="#portfolio">
                                            {item.cta}
                                            <ArrowUpRight className="w-4 h-4" />
                                        </a>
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
