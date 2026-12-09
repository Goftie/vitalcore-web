import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import { SiteProvider } from "@/components/providers";
import { SearchSheet } from "@/components/layout/SearchSheet";
import { Footer } from "@/components/layout/Footer";

/* Nohemi (CI headline font) — freeware by Rajesh Rajput; files are used unmodified. */
const nohemi = localFont({
  src: [
    { path: "../assets/fonts/Nohemi-Regular.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/Nohemi-Medium.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-nohemi",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Vital Core — A Formula with Purpose", template: "%s — Vital Core" },
  description:
    "Thoughtfully formulated supplements designed to support your body and bring balance to everyday living.",
};

export const viewport: Viewport = { themeColor: "#fd562a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={nohemi.variable}>
      <body>
        <SiteProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-cream"
          >
            Skip to content
          </a>
          {children}
          <Footer />
          <SearchSheet />
        </SiteProvider>
      </body>
    </html>
  );
}
