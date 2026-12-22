import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/utils/whatsapp";
import { Download } from "lucide-react";
import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

export default function HomeSection({ dict }: { dict: Dictionary["home"] }) {
    return (
        <section
            className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 items-center px-4 pb-16 pt-[144px]"
            id="home"
        >
            <div className="flex flex-col gap-4">
                <p className="text-lg font-semibold">{dict.role}</p>
                <h1 className="text-4xl md:text-[42px] leading-tight font-bold mb-4 text-primary">{dict["i'am"]}</h1>
                <p className="text-lg">
                    {dict.description}
                </p>
                <p className="text-lg">
                    {dict.subDescription}
                </p>

                <div className="flex gap-4 flex-wrap">
                    {WHATSAPP_URL && (
                        <Button asChild className="cursor-pointer">
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                                {dict.buttonContact}
                            </a>
                        </Button>
                    )}
                    <Button asChild className="cursor-pointer" variant="outline">
                        <a href="/lucas-paris.pdf" download>
                            {dict.CVButton} <Download aria-hidden="true" />
                        </a>
                    </Button>
                </div>
            </div>

            <div className="flex justify-center items-center">
                <Image
                    src="/banner.webp"
                    width={350}
                    height={350}
                    alt="Lucas Paris"
                    className="p-4"
                    preload
                    style={{ borderRadius: '13rem' }}
                />
            </div>
        </section>
    );
}
