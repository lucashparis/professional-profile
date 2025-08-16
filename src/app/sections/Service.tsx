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
import { Separator } from "@/components/ui/separator"
import { scrollToSection } from "@/utils/scrollToSection";

const services = [
    {
        icon: MonitorSmartphone,
        title: "Frontend Moderno",
        description: "Interfaces ricas e acessíveis",
        content: "Desenvolvimento de UIs reativas com React, Next.js e Tailwind, garantindo performance, SEO e ótima experiência do usuário.",
        cta: "Ver Portfolio",
    },
    {
        icon: Server,
        title: "APIs & Back-end",
        description: "Escalável e seguro",
        content: "Criação de APIs REST em Node.js e Python com autenticação e boas práticas de segurança.",
        cta: "Ver Portfolio",
    },
    {
        icon: Smartphone,
        title: "Mobile & PWAs",
        description: "Apps responsivos",
        content: "Aplicações mobile-first e Progressive Web Apps que entregam uma experiência nativa em qualquer dispositivo.",
        cta: "Ver Portfolio",
    },
    {
        icon: Users,
        title: "Consultoria Técnica para time ágil",
        description: "Aprimoramento contínuo",
        content: "Apoio especializado para equipes ágeis, promovendo melhores práticas técnicas com metodologias como Scrum e Kanban, acelerando o ciclo de desenvolvimento.",
        cta: "Ver Portfolio",
    },
    {
        icon: Database,
        title: "Carga de dados",
        description: "Processamento eficiente",
        content: "Soluções para manipulação, migração e integração de grandes volumes de dados com segurança e alta performance.",
        cta: "Ver Portfolio",
    },
    {
        icon: ChartBar,
        title: "BI (Business Intelligence)",
        description: "Insights visuais",
        content: "Criação de dashboards interativos e gráficos dinâmicos para facilitar a análise e tomada de decisão baseada em dados.",
        cta: "Ver Portfolio",
    },
];

export default function ServicesSection() {
    return (
        <section
            className="flex justify-center"
            id="services"
            style={{
                backgroundColor: '#e54c4c14'
            }}
        >
            <div className="max-w-[1280px] px-4 md:px-[118px] bg-no-repeat bg-cover bg-center py-16">
                <div className="flex flex-col items-center gap-4 text-center mb-12">
                    <h6 className="text-2xl font-semibold">COMO POSSO TE AJUDAR?</h6>
                    <div className="w-1/6 h-[3px] bg-primary">
                        <Separator />
                    </div>
                    <p className="text-slate-500 text-lg max-w-2xl">
                        De forma completa em todas as fases do ciclo de desenvolvimento web, entregando soluções escaláveis, performáticas e alinhadas às melhores práticas ágeis.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map(({ icon: Icon, title, description, content, cta }) => (
                        <Card key={title} className="flex flex-col">
                            <CardHeader className="space-y-2">
                                <Icon className="w-8 h-8 text-primary" />
                                <CardTitle>{title}</CardTitle>
                                <CardDescription>{description}</CardDescription>
                            </CardHeader>

                            <CardContent className="flex-1">
                                <p className="text-slate-600">{content}</p>
                            </CardContent>

                            <CardFooter>
                                <Button variant="link" className="!p-0 gap-1 cursor-pointer" onClick={() => scrollToSection("portfolio")}>
                                    {cta}
                                    <ArrowUpRight className="w-4 h-4" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section >
    );
}
