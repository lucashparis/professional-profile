"use client";

import { Button } from "@/components/ui/button";
import { handleClick } from "@/utils/redirectWhatsapp";
import { Download } from "lucide-react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function HomeSection() {
    const { t } = useTranslation();

    return (
        <section
            className="max-w-[1280px] mx-auto bg-no-repeat bg-cover bg-center grid grid-cols-1 md:grid-cols-2 items-center px-4 pb-16 pt-[144px]"
            id="home"
        >
            <div className="flex flex-col gap-4">
                <p className="text-lg font-semibold">{t('home.role')}</p>
                <h1 className="text-4xl md:text-[42px] leading-tight font-bold mb-4 text-primary">{t("home.i'am")}</h1>
                <p className="text-lg">
                    {t('home.description')}
                </p>
                <p className="text-lg">
                    {t('home.subDescription')}
                </p>

                <div className="flex gap-4 flex-wrap">
                    <Button className="cursor-pointer" onClick={handleClick}>
                        {t('home.buttonContact')}
                    </Button>
                    <a href="/lucas-paris.pdf" download>
                        <Button className="cursor-pointer" variant="outline">
                            {t('home.CVButton')} <Download />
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
                    preload
                    style={{ borderRadius: '13rem' }}
                />
            </div>
        </section>
    );
}
