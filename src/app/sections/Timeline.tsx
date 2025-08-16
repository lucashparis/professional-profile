import { useState } from "react";
import { Check, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TimelineSection() {
    const [expandedIndexes, setExpandedIndexes] = useState<{ [key: number]: boolean }>({});
    const [showAllExperiences, setShowAllExperiences] = useState(false);

    const experiences = [
        {
            date: "2023 - Atual",
            title: "Desenvolvedor FullStack Sênior",
            company: "Reufy · Rio Grande do Sul",
            description: [
                "Líder no desenvolvimento de plataformas B2B e B2C voltadas para o setor da saúde, contribuindo para um aumento de 37% na eficiência operacional e melhoria da experiência do usuário, com foco em desempenho, usabilidade e confiabilidade.",
                "Liderança técnica do time de desenvolvimento, orientando decisões arquiteturais, promovendo o alinhamento entre as equipes de tecnologia e negócio, e garantindo a evolução contínua por meio de mentorias, sessões de pair programming e disseminação de boas práticas.",
                "Responsável pelas revisões de código de novas funcionalidades e ajustes, assegurando qualidade e aderência às boas práticas.",
                "Atuação no planejamento e mensuração de prazos, com 80% de assertividade na construção de épicos e estimativas.",
                "Desenvolvimento de aplicações web escaláveis com React, Angular, Node.js, TypeScript e JavaScript, resultando em mais de 100% de ganho de performance por meio de arquitetura modular e princípios de Clean Code.",
                "Criação de biblioteca customizada para prescrição médica integrada ao prontuário eletrônico, aumentando em 45% a adesão ao recebimento digital e otimizando o fluxo de prescrições.",
                "Melhoria na agenda médica, reduzindo em 32% os conflitos de agendamento e aumentando a eficiência operacional.",
                "Atualização contínua das tecnologias utilizadas, garantindo compatibilidade, segurança e estabilidade das aplicações.",
                "Implementação de um processo de onboarding dinâmico, que elevou em 55% a taxa de conclusão de cadastro para novos usuários.",
                "Integração com hubs de pagamento (Asaas, Reufy Pay), automatizando fluxos financeiros.",
            ],
            side: "right",
        },
        {
            date: "2023 - Atual",
            title: "Desenvolvedor FullStack Sênior",
            company: "Reufy · Rio Grande do Sul",
            description: [
                "Líder no desenvolvimento de plataformas B2B e B2C voltadas para o setor da saúde, contribuindo para um aumento de 37% na eficiência operacional e melhoria da experiência do usuário, com foco em desempenho, usabilidade e confiabilidade.",
                "Liderança técnica do time de desenvolvimento, orientando decisões arquiteturais, promovendo o alinhamento entre as equipes de tecnologia e negócio, e garantindo a evolução contínua por meio de mentorias, sessões de pair programming e disseminação de boas práticas.",
                "Responsável pelas revisões de código de novas funcionalidades e ajustes, assegurando qualidade e aderência às boas práticas.",
                "Atuação no planejamento e mensuração de prazos, com 80% de assertividade na construção de épicos e estimativas.",
                "Desenvolvimento de aplicações web escaláveis com React, Angular, Node.js, TypeScript e JavaScript, resultando em mais de 100% de ganho de performance por meio de arquitetura modular e princípios de Clean Code.",
                "Criação de biblioteca customizada para prescrição médica integrada ao prontuário eletrônico, aumentando em 45% a adesão ao recebimento digital e otimizando o fluxo de prescrições.",
                "Melhoria na agenda médica, reduzindo em 32% os conflitos de agendamento e aumentando a eficiência operacional.",
                "Atualização contínua das tecnologias utilizadas, garantindo compatibilidade, segurança e estabilidade das aplicações.",
                "Implementação de um processo de onboarding dinâmico, que elevou em 55% a taxa de conclusão de cadastro para novos usuários.",
                "Integração com hubs de pagamento (Asaas, Reufy Pay), automatizando fluxos financeiros.",
            ],
            side: "left",
        },
        {
            date: "2022 - 2023",
            title: "Desenvolvedor FullStack Pleno",
            company: "Ciapetro Distribuidora de Combustiveis Ltda · Cianorte",
            description: [
                "Desenvolvimento de interfaces modernas com React e Tailwind.",
                "Integração com APIs financeiras RESTful.",
                "Análise e levantamento de requisitos, liderando a definição de mais de 10 sprints e roadmaps estratégicos que aumentaram em 27% a eficiência na entrega de projetos.",
                "Desenvolvimento de sistemas para o setor de distribuição de combustíveis e energia renovável, utilizando Node.js, Python, Next.js, React.js, React Native, TypeScript e JavaScript, com foco na integração de dados com plataformas ERP e BI, aumentando em 15% a precisão dos relatórios operacionais.",
                "Funcionalidades que elevaram a eficiência operacional em até 30%, aplicando práticas de SQL e PostgreSQL para consultas de alta performance.",
                "Responsável pela manutenção e evolução de aplicações do grupo, incluindo os aplicativos APP Uauh Cartões e APP Uauh Representantes, desenvolvidos com React Native, além do site institucional da marca.",
                "Integração de novos métodos de pagamento, resolução de falhas críticas e otimização de processos, gerando um aumento de 25% na experiência do usuário e de 15% na taxa de conversão.",
                "Metodologia de trabalho baseada em Scrum, com forte participação em reuniões de planejamento, review e retrospectivas.",
            ],
            side: "right",
        },
        {
            date: "2022 - 2023",
            title: "Desenvolvedor Mobile Pleno",
            company: "Uauh Cartões · Cianorte",
            description: [
                "Manutenção de apps móveis e sistemas web.",
                "Integração com meios de pagamento.",
            ],
            side: "left",
        },
        {
            date: "2021 - 2022",
            title: "Desenvolvedor FullStack Junior",
            company: "Grupo DBM de Tecnologia · Presencial",
            description: [
                "Análise e levantamento de requisitos.",
                "Foco em sistemas de gestão para profissionais de saúde.",
                "Integrações com APIs REST e ERPs do setor têxtil, como TOTVS e Linx, automatizando sincronizações de pedidos, consultas de estoque e outras operações comerciais.",
                "Funcionalidades para alterações em lote, reduzindo em 40% o tempo de sincronização de dados salvos offline por representantes comerciais.",
                "Ativamente de implantações, visitas técnicas e treinamentos, contribuindo para uma redução de 50% no tempo médio de ativação de novos clientes.",
                "Versionamento e nas atualizações periódicas das aplicações, elevando a satisfação dos usuários de 42% para 80%, com base em métricas internas.",
                "Layouts e interfaces do sistema para facilitar fluxos de criação de novos clientes, otimizando a experiência do usuário em ambientes mobile e web.",
            ],
            side: "right",
        },
        {
            date: "2020 - 2021",
            title: "Técnico de Implantação",
            company: "Grupo DBM de Tecnologia · Presencial",
            description: [
                "Implantação de sistemas de controle e relatórios.",
                "Soluções para distribuidoras de energia renovável.",
                "Atuação como Técnico de Implantação de Sistemas, realizando análise de requisitos para garantir o alinhamento das soluções às necessidades dos clientes.",
                "Condução de visitas técnicas, treinamentos e apresentações para facilitar a adoção e o uso eficiente dos sistemas.",
                "Responsável pelo gerenciamento de atualizações de sistema, assegurando estabilidade e continuidade dos serviços.",
                "Execução de processos de migração de dados entre integrações, garantindo transições seguras.",
            ],
            side: "left",
        },
        {
            date: "2019 - 2020",
            title: "Suporte Técnico",
            company: "Grupo DBM de Tecnologia · Presencial",
            description: [
                "Atuei como Suporte Técnico, realizando configurações de regras de negócio e ministrando treinamentos para usuários.",
                "Fui responsável pelo atendimento aos usuários via chat, sistema de chamados e telefone.",
                "Gerenciei o cadastro de solicitações de desenvolvimento, garantindo um fluxo de trabalho eficiente e um atendimento de qualidade.",
            ],
            side: "right",
        },
    ];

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
                <h6 className="text-2xl font-semibold uppercase">TRAGETÓRIA PROFISSIONAL</h6>
                <p className="text-slate-500 mt-2">
                    Transformo desafios técnicos em resultados concretos, com sistemas integrados que melhoram processos e ampliam a satisfação dos usuários.
                </p>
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
                                            {isExpanded ? "Ver menos" : "Ver mais"}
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
                        {showAllExperiences ? "Mostrar menos" : "Exibir todas"}
                    </Button>
                </div>
            )}
        </section>
    );
}
