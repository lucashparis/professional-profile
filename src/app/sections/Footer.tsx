import { useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
// The page is prerendered at build time: hydrate with the build year, then show the current one.
const getBuildYear = () => Number(process.env.BUILD_YEAR);

export default function Footer() {
    const { t } = useTranslation();
    const year = useSyncExternalStore(subscribe, getYear, getBuildYear);

    return (
        <footer className="bg-background border-t py-6 text-center text-sm sm:text-base">
            © {year} Lucas Paris. {t('footer.rightsReserved')}
        </footer>
    );
}
