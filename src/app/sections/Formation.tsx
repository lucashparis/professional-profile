import { scrollToSection } from "@/utils/scrollToSection";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useTranslation } from "react-i18next";

interface FormationItem {
    title: string;
    emphasis: string;
    institution: string;
}

export default function FormationSection() {
    const { t } = useTranslation();
    const academicFormation = t("formation.items", { returnObjects: true }) as FormationItem[];

    return (
        <section
            className="max-w-[1280px] mx-auto bg-no-repeat bg-cover bg-center grid grid-cols-1 md:grid-cols-2 items-center px-4 py-16 gap-8"
            id="formation"
        >
            <div className="order-1 md:order-2 flex flex-col gap-4">
                <h3 className="text-3xl font-bold mb-4 text-primary">
                    {t("formation.title")}
                </h3>

                {academicFormation.map((item, index) => (
                    <div key={index}>
                        <p className="text-lg font-semibold">
                            {item.title}{" "}
                            <span className="text-primary font-medium">{item.emphasis}</span>
                        </p>
                        <p className="text-slate-500">{item.institution}</p>
                    </div>
                ))}

                <div>
                    <Button
                        className="cursor-pointer"
                        onClick={() => scrollToSection("portfolio")}
                    >
                        {t("formation.portfolioButton")}
                    </Button>
                </div>
            </div>

            <div className="order-2 md:order-1 flex justify-center items-center">
                <Image
                    src="/formation.png"
                    width={350}
                    height={350}
                    className="p-4"
                    style={{ borderRadius: "13rem" }}
                    alt="Lucas Paris"
                />
            </div>
        </section>
    );
}