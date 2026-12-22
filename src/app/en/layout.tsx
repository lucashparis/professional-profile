import RootDocument from "../components/RootDocument";
import { buildMetadata } from "@/i18n/metadata";

export function generateMetadata() {
  return buildMetadata("en");
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
