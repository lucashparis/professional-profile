import { Button } from "@/components/ui/button"
import { handleClick } from "@/utils/redirectWhatsapp";
import { Download } from "lucide-react";
import Image from "next/image";

export default function HomeSection() {
    return (
        <section
            className="max-w-[1280px] mx-auto bg-no-repeat bg-cover bg-center grid grid-cols-1 md:grid-cols-2 items-center px-4 pb-16 pt-[144px]"
            id="home"
        >
            <div className="flex flex-col gap-4">
                <h6 className="text-lg font-semibold">Líder de Tecnologia</h6>
                <h2 className="text-3xl font-bold mb-4 text-primary">Eu Sou Lucas Paris</h2>
                <p className="text-slate-500 text-lg">
                    Desenvolvedor Fullstack Sênior com mais de 6 anos de experiência na criação de soluções web escaláveis e performáticas em ambientes B2B e B2C.
                    Especialista em JavaScript e seus frameworks, com foco em performance, manutenibilidade e arquitetura modular.
                    Atuação com boas práticas como Clean Code. Experiência sólida em integrações complexas, liderança técnica e planejamento de sprints ágeis.
                    Colabora com equipes multidisciplinares, prezando por comunicação clara, entrega de valor e melhoria contínua.
                </p>
                <p className="text-slate-500 text-lg">
                    Membro ativo e criador de conteúdo para comunidade com mais de 319 mil integrantes dedicada a JavaScript e suas tecnologias.
                </p>

                <div className="flex gap-4 flex-wrap">
                    <Button className="cursor-pointer" onClick={handleClick}>Contratar</Button>
                    <a href="/lucas-paris.pdf" download>
                        <Button className="cursor-pointer" variant="outline">
                            Baixar Currículo <Download />
                        </Button>
                    </a>
                </div>
            </div>

            <div className="flex justify-center items-center">
                <Image
                    src="/banner.png"
                    width={350}
                    height={350}
                    alt="Lucas Paris"
                    className="p-4"
                    style={{ borderRadius: '13rem' }}
                />
            </div>
        </section>
    );
}
