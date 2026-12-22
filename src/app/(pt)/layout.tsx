import RootDocument from "../components/RootDocument";
import { siteMetadata } from "@/i18n/metadata";

export const metadata = siteMetadata;

export default function PortugueseLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="pt">{children}</RootDocument>;
}
