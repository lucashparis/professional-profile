import { useTranslation } from "react-i18next";

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="bg-background border-t py-6 text-center text-sm sm:text-base">
            {/* The page is prerendered at build time: the year can differ on the client. */}
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Lucas Paris. {t('footer.rightsReserved')}
        </footer>
    );
}
