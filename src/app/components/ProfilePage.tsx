import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";
import HomeSection from "../sections/Home";
import FormationSection from "../sections/Formation";
import ServicesSection from "../sections/Service";
import TimelineSection from "../sections/Timeline";
import Portfolio from "../sections/Portfolio";
import Feedback from "../sections/Feedback";
import Footer from "../sections/Footer";
import Menu from "../sections/Menu";
import WhatsAppButton from "./WhatsAppButton";

/** The whole profile in one language, rendered on the server. */
export default function ProfilePage({ lang }: { lang: Locale }) {
    const dict = getDictionary(lang);

    return (
        <div className="flex flex-col min-h-screen">
            <Menu lang={lang} dict={dict.menu} />

            <main className="flex-1">
                <HomeSection dict={dict.home} />
                <FormationSection dict={dict.formation} />
                <ServicesSection dict={dict.services} />
                <TimelineSection dict={dict.timeline} />
                <Portfolio dict={dict.portfolio} />
                <Feedback dict={dict.feedback} />
            </main>

            <Footer dict={dict.footer} />
            <WhatsAppButton label={dict.menu.whatsapp} />
        </div>
    );
}
