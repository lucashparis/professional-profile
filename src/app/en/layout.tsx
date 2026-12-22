import RootDocument from "../components/RootDocument";
import { siteMetadata } from "@/i18n/metadata";

export const metadata = siteMetadata;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
