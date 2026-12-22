import RootDocument from "../components/RootDocument";
import { buildMetadata } from "@/i18n/metadata";

export function generateMetadata() {
  return buildMetadata("pt");
}

export default function PortugueseLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="pt">{children}</RootDocument>;
}
