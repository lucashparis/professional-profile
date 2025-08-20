import { useTranslation } from "react-i18next";

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="bg-white border-t py-6 text-center text-gray-500 text-sm sm:text-base">
            © {new Date().getFullYear()} Lucas Paris. {t('footer.rightsReserved')}
        </footer>
    );
}
