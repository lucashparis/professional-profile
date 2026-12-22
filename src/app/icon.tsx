import { renderMonogram } from "@/lib/monogram";

const SIZES = [32, 192, 512];

// Served at /icon/32, /icon/192 and /icon/512; the manifest points at the two large ones.
export function generateImageMetadata() {
  return SIZES.map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType: "image/png",
  }));
}

export default async function Icon({ id }: { id: Promise<string> }) {
  const size = Number(await id);
  // Rounded corners for the tab favicon; the large ones are full-bleed squares the OS can mask.
  return renderMonogram(size, { rounded: size === 32 });
}
