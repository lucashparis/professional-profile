import { ImageResponse } from "next/og";

// Brand red oklch(0.63 0.19 24.4) in hex: Satori (ImageResponse) does not parse oklch.
export const BRAND_COLOR = "#e54c4c";

export function renderMonogram(size: number, { rounded = false } = {}) {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: BRAND_COLOR,
                    color: "#ffffff",
                    fontSize: size * 0.5,
                    letterSpacing: -size * 0.02,
                    borderRadius: rounded ? size * 0.2 : 0,
                }}
            >
                LP
            </div>
        ),
        { width: size, height: size }
    );
}
