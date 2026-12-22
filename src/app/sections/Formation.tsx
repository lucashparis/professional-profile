import { Button } from "@/components/ui/button";
import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

export default function FormationSection({ dict }: { dict: Dictionary["formation"] }) {
    return (
        <section
            className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 items-center px-4 py-16 gap-8"
            id="formation"
        >
            <div className="order-1 md:order-2 flex flex-col gap-4">
                <h2 className="text-3xl font-bold mb-4 text-primary">
                    {dict.title}
                </h2>

                {dict.items.map((item, index) => (
                    <div key={index}>
                        <p className="text-lg font-semibold">
                            {item.title}{" "}
                            <span className="text-primary font-medium">{item.emphasis}</span>
                        </p>
                        <p>{item.institution}</p>
                    </div>
                ))}

                <div>
                    <Button asChild className="cursor-pointer">
                        <a href="#portfolio">{dict.portfolioButton}</a>
                    </Button>
                </div>
            </div>

            <div className="order-2 md:order-1 flex justify-center items-center">
                <Image
                    src="/formation.webp"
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
