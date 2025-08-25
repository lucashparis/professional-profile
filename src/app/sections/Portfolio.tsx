import { useState, useMemo } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { X } from "lucide-react"

const services = [
    { title: "Agenda Online", image: "/portfolio/reufy/agenda.png", categories: ["Plataforma B2B"] },
    { title: "Sistema Financeiro", image: "/portfolio/reufy/financeiro.png", categories: ["Plataforma B2B"] },
    { title: "Prontuário Eletrônico", image: "/portfolio/reufy/prontuario.png", categories: ["Plataforma B2B"] },
    { title: "Pagamento Integrado", image: "/portfolio/reufy/reufy-pay.jpg", categories: ["Integração"] },
    { title: "Agendamento de Consultas Online", image: "/portfolio/reufy/landing-page.png", categories: ["Plataforma B2C", "Site"] },
    { title: "Perfil Público para Profissionais", image: "/portfolio/reufy/perfil-publico.png", categories: ["Plataforma B2C"] },
    { title: "Landing Page para Agendamentos", image: "/portfolio/reufy/professional.png", categories: ["Plataforma B2C"] },
    { title: "Perfil Público para Clínicas", image: "/portfolio/reufy/perfil-publico-clinica.png", categories: ["Plataforma B2C"] },
    { title: "Meios de Pagamento", image: "/portfolio/reufy/reufy-pay.webp", categories: ["Integração"] },

    { title: "Aplicativo Uauh Cartões", image: "/portfolio/uauh-cartoes/app.png", categories: ["Mobile / PWA", "Sustentação"] },
    { title: "Uauh Cartões Benefícios", image: "/portfolio/uauh-cartoes/plataforma.jpg", categories: ["Site", "Sustentação"] },

    { title: "Lista de Produtos", image: "/portfolio/grupo-dbm/app.jpg", categories: ["Mobile / PWA", "Plataforma B2B", "Sustentação"] },
    { title: "Catálogo de Vestuário", image: "/portfolio/grupo-dbm/colecao.png", categories: ["Mobile / PWA", "Plataforma B2B", "Sustentação"] },
    { title: "Grade de Pedidos", image: "/portfolio/grupo-dbm/mforce-grade.png", categories: ["Mobile / PWA", "Plataforma B2B", "Sustentação"] },
    { title: "Mapa de Calor", image: "/portfolio/grupo-dbm/mapa-calor.png", categories: ["Mobile / PWA", "Plataforma B2B", "Sustentação"] },
    { title: "Desenvolvimento de Software", image: "/portfolio/grupo-dbm/suporte.jpg", categories: ["Treinamento"] },

    { title: "Hype Agendamentos", image: "/portfolio/hype/app.jpg", categories: ["Mobile / PWA"] },
    { title: "Plataforma Hype Agendamentos", image: "/portfolio/hype/dashboard.jpg", categories: ["Mobile / PWA", "Plataforma B2B"] },

    { title: "Dashboard Integrado", image: "/portfolio/ciapetro/metabase.png", categories: ["Data Science"] },
]

export default function Portfolio() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null)
    const [selectedCategory, setSelectedCategory] = useState("Todos")
    const [isFading, setIsFading] = useState(false)
    const [showAll, setShowAll] = useState(false)

    const categories = useMemo(() => {
        const all = services.flatMap(item => item.categories)
        return ["Todos", ...Array.from(new Set(all))]
    }, [])

    const filteredServices = useMemo(() => {
        if (selectedCategory === "Todos") return services
        return services.filter(service => service.categories.includes(selectedCategory))
    }, [selectedCategory])

    const visibleServices = useMemo(() => {
        return showAll ? filteredServices : filteredServices.slice(0, 8)
    }, [filteredServices, showAll])

    const handleCategoryChange = (category: string) => {
        setIsFading(true)
        setTimeout(() => {
            setSelectedCategory(category)
            setShowAll(false)
            setIsFading(false)
        }, 300)
    }

    return (
        <section className="max-w-[1280px] mx-auto bg-no-repeat bg-cover bg-center px-4 py-16" id="portfolio">
            <div className="flex flex-col items-center gap-4 text-center mb-12">
                <h2 className="text-2xl font-semibold">Portfolio</h2>
                <div className="w-1/6 h-[3px] bg-primary">
                    <Separator />
                </div>
                <p className="text-lg max-w-2xl">Alguns de meus trabalhos que realizei até hoje</p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-10">
                {categories.map((category) => (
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
                        {showAll ? "Ver menos" : "Ver mais"}
                    </Button>
                </div>
            )}

            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
                <DialogContent className="p-0 sm:max-w-4xl" showCloseButton={false}>
                    <DialogTitle className="sr-only">Visualização da imagem</DialogTitle>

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
                                alt="Visualização"
                                fill
                                className="object-contain rounded"
                            />
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    )
}
