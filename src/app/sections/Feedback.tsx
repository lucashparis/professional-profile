import { useEffect, useRef, useState } from "react";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const feedbacks = [
    {
        professional: 'Leandro Missel',
        image: '/feedback/leandro-missel.jpg',
        role: 'Senior Software Engineer',
        date: 'julho de 2024',
        comment: `Lucas é um profissional dedicado e se importa com a qualidade do produto. Tem boas habilidades interpessoais e conheçe muito bem tecnologias como Javascript, React e Angular.
        Desempenhou com sucesso muitos trabalhos quando trabalhamos juntos, em destaque a manipulação de eventos em agendas.`
    },
    {
        professional: 'Everton Levi',
        image: '/feedback/everton-levi.jpg',
        role: 'Full Stack Engineer',
        date: 'junho de 2024',
        comment: `Lucas possui um conjunto impressionante de habilidades. Em termos de hard skills, ele é extremamente curioso e está sempre empenhado em entender as tecnologias e os problemas com que trabalha. No que diz respeito às soft skills, Lucas se destaca como um verdadeiro parceiro de equipe. Ele comunica-se de forma eficaz e demonstra um forte senso de propriedade em relação aos projetos. As equipes que têm Lucas a bordo ganham um colaborador dedicado e versátil, comprometido em alcançar os objetivos com excelência.`
    },
    {
        professional: 'Willinghan B. Tomaz',
        image: '/feedback/willinghan-tomaz.jpg',
        role: 'Engenheiro de Software Fullstack',
        date: 'fevereiro de 2024',
        comment: `Trabalhei com o Lucas Paris no mesmo projeto, atuando ambos como Desenvolvedor Fullstack. Lucas é uma pessoa extremamente profissional com um amplo conhecimento nas áreas de React, Node, Next, Typescript, MongoDB, NestJS e Angular, as quais foram tecnologias que trabalhamos juntos e pude notar sua habilidade e facilidade em resolver problemas. Além disso, é um profissional muito organizado e assíduo.`
    },
    {
        professional: 'Alexandre Silva',
        image: '/feedback/alexandre-silva.jpg',
        role: 'Head de Tecnologia',
        date: 'agosto de 2023',
        comment: `O Lucas é um profissional excepcional e talentoso. Durante o tempo em que trabalhou conosco como full stack developer, Lucas demonstrou uma notável paixão pela tecnologia e uma dedicação incomparável à excelência em seu trabalho. 
        O que o diferencia é sua habilidade de colaboração e comunicação. Ele é um membro da equipe que sempre está disposto a compartilhar conhecimento, ajudar os colegas e encontrar soluções inovadoras para os desafios técnicos que enfrentamos. Possui capacidade de explicar conceitos técnicos de maneira clara e concisa, especialmente quando trabalhamos em projetos multidisciplinares. Altamente comprometido e confiável. Sempre atento aos detalhes, sua mentalidade orientada a resultados fazem dele um recurso valioso para qualquer equipe de desenvolvimento.
        Em resumo, recomendo o Lucas sem hesitação para qualquer equipe ou projeto que busque um desenvolvedor full stack apaixonado, competente e comprometido.`
    },
    {
        professional: 'Edinaldo Luiz dos Santos',
        image: '/feedback/edinaldo-luiz.jpg',
        role: 'Supervisor Contábil',
        date: 'maio de 2023',
        comment: `Lucas é um ótimo profissional. Já trabalhei com ele e tive contato direto com sua habilidade e conhecimento. É um cara muito aplicado, com bastante noção do que é passado e apresentado para ele. Com base na situação tecnológica, tem muito conhecimento e visão do que precisa ser criado e melhorado. Considero nota 10 como profissional.`
    },
    {
        professional: 'Lucas Lima',
        image: '/feedback/lucas-emanuel.jpg',
        role: 'General Manager | Project Manager | Team Lead',
        date: 'dezembro de 2022',
        comment: `Lucas é um profissional de excelência. Tive a oportunidade e o prazer de trabalhar ao lado dele.
        Lucas foi um mentor de ponta, pois com sua facilidade em transmitir conhecimento, pôde me auxiliar e direcionar da melhor maneira possível, assim como fez com diversas outras pessoas. Tecnicamente é uma das melhores pessoas que já vi no mercado de trabalho. Lucas é extremamente organizado, disciplinado e possui uma diligência fora do normal, fazendo com que consiga pensar em soluções e resolver qualquer assunto/problema que possa haver no dia a dia.
        Lucas é apaixonado no que faz, está sempre em busca de novos conhecimentos e profissionalizações. Qualquer que seja a equipe em que ele esteja, ela será privilegiada com sua presença.`
    },
    {
        professional: 'Bruno Heringer',
        image: '/feedback/bruno-heringer.jpg',
        role: 'Business Analyst',
        date: 'julho de 2022',
        comment: `Tive a oportunidade de aprender e aprimorar meus conhecimentos com o Lucas, além da experiência que pude adquirir ao trabalhar com ele e por todo crescimento profissional e pessoal que obtive. Ótimo profissional! É um membro importante para a equipe.`
    },
    {
        professional: 'Wellington Canela',
        image: '/feedback/wellington-canela.jpg',
        role: 'Contador - Analista Societário',
        date: 'fevereiro de 2022',
        comment: `Lucas possui fortes competências técnicas e uma excelente visão estratégica e de negócio. Adicionalmente, possui qualidades enquanto pessoa, fundamentais em qualquer organização. Destaco a sua força, resiliência, empatia, simpatia e excelente capacidade de comunicação e resolver problemas. Trabalhamos juntos em Hackathons e considero que Lucas tem todas as condições para continuar evoluindo na sua carreira, constituindo um ativo de enorme valor para qualquer organização.`
    },
    {
        professional: 'Jean Vitor',
        image: '/feedback/jean-vitor.jpg',
        role: 'Desenvolvedor de software Backend GoLang',
        date: 'janeiro de 2022',
        comment: `Lucas me direcionou logo ao entrar na empresa, sendo um guia e auxiliando em tudo que foi necessário para me familiarizar. Mesmo que em setores diferentes, era possível visualizar toda a sua dedicação e esforço. Lucas é um ótimo colega de trabalho e está sempre disposto a ensinar e transmitir todo seu conhecimento, tem uma ótima didática, além de ser um excelente profissional em sua área e ter muito comprometimento com a empresa.`
    },
    {
        professional: 'Rodrigo Silva Testa',
        image: '/feedback/rodrigo-testa.jpg',
        role: 'Analista de Implantação',
        date: 'agosto de 2021',
        comment: `Lucas é um excelente profissional, atencioso e comprometido. Tenho o grande prazer de trabalhar ao lado de uma pessoa que faz com amor o que gosta, tem um excelente empenho e dedicação, sempre buscando o melhor para si e para todos à sua volta.`
    },
    {
        professional: 'Eduardo Pires Lucio',
        image: '/feedback/eduardo-pires.jpg',
        role: 'Full Stack Developer',
        date: 'agosto de 2021',
        comment: `O Lucas possui fortes competências técnicas, é uma pessoa extremamente dedicada em tudo que faz. Adicionalmente, destaco a sua força, resiliência, empatia, simpatia e excelente capacidade de comunicação e de auxiliar as pessoas no qual possui uma ótima competência de trabalho em equipe.`
    },
    {
        professional: 'Alex Silva',
        image: '/feedback/alex-silva.jpg',
        role: 'Desenvolvedor Full Stack',
        date: 'agosto de 2021',
        comment: `Lucas tem velocidade de aprendizado e desenvolvimento notáveis, possui ótimo relacionamento com todos a sua volta, sempre buscando ajudar a todos. Excelente raciocínio e capacidade de absorver informação. Possui espírito de equipe, é um excelente profissional.`
    },
    {
        professional: 'Marcio Satin',
        image: '/feedback/marcio-satin.jpg',
        role: 'Software Engineer',
        date: 'junho de 2021',
        comment: `Sempre buscando melhorar a cada dia. Profissional dedicado tomando atitudes pensando na equipe. Ótima lógica, colaborativo, tem ótima comunicação. Seu trabalho em equipe é elogiável. Profissional altamente recomendado.`
    },
    {
        professional: 'Diego Carreira',
        image: '/feedback/diego-carreira.jpg',
        role: 'Frontend Engineer',
        date: 'março de 2021',
        comment: `Lucas é dedicado, assimila conhecimentos e evolui muito rápido. É muito organizado e entrega sempre com qualidade. Também tem um excelente relacionamento interpessoal.`
    },
    {
        professional: 'Thales S Ribeiro',
        image: '/feedback/thales-ribeiro.jpg',
        role: 'Manager, Customer Success',
        date: 'agosto de 2025',
        comment: `Tenho a oportunidade de trabalhar com o Lucas Paris em diversos projetos de desenvolvimento de software, e posso afirmar que ele é um profissional altamente competente, comprometido e inovador. Sua capacidade de compreender problemas complexos e propor soluções eficientes é notável, sempre aplicando as melhores práticas de engenharia de software e mantendo um código limpo e bem estruturado. 
        Além de suas habilidades técnicas, Lucas demonstra excelente comunicação e colaboração em equipe, contribuindo para um ambiente de trabalho produtivo e motivador. Sua proatividade e atenção aos detalhes garantem a entrega de resultados consistentes e de alta qualidade. 
        Recomendo fortemente o Lucas para qualquer desafio que envolva desenvolvimento de software, arquitetura de sistemas e inovação tecnológica.`
    }
];

export default function Feedback() {
    const [index, setIndex] = useState(0);
    const [fade, setFade] = useState(true);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const total = feedbacks.length;

    const clearExistingInterval = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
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
    }, []);

    const currentFeedback = feedbacks[index];

    return (
        <section
            className="flex justify-center"
            id="feedback"
            style={{
                backgroundColor: '#e54c4c14'
            }}
        >
            <div className="max-w-[1280px] px-4 md:px-[118px] bg-no-repeat bg-cover bg-center py-16">
                <div className="flex flex-col items-center gap-4 text-center mb-12">
                    <h6 className="text-2xl font-semibold">Feedback</h6>
                    <div className="w-1/6 h-[3px] bg-primary">
                        <Separator />
                    </div>
                    <p className="text-slate-500 text-lg max-w-2xl">
                        Avaliações de grandes profissionais com quem colaborei
                    </p>
                </div>

                <div className="w-full max-w-3xl mx-auto flex flex-col items-center gap-6 p-6 border rounded-lg shadow-xl min-h-[400px] bg-white">
                    <div
                        className={`
            flex flex-col items-center w-full mt-4 transition-all duration-500 ease-in-out
            ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
          `}
                    >
                        <Image
                            src={currentFeedback.image}
                            width={50}
                            height={50}
                            alt="foto de perfil"
                            className="rounded-full mb-2"
                        />
                        <p className="font-semibold">{currentFeedback.professional}</p>
                        <p className="text-sm text-gray-600">
                            {currentFeedback.role} - {currentFeedback.date}
                        </p>

                        <p className="text-lg italic whitespace-pre-line mt-6 text-center">
                            {currentFeedback.comment}
                        </p>
                    </div>

                    <div className="flex items-center justify-between w-full mt-6">
                        <Button
                            variant="default"
                            onClick={goPrev}
                            className="capitalize cursor-pointer"
                        >
                            Anterior
                        </Button>

                        <span className="text-gray-700 font-medium">
                            {index + 1} / {total}
                        </span>

                        <Button
                            variant="default"
                            onClick={goNext}
                            className="capitalize cursor-pointer"
                        >
                            Próximo
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
