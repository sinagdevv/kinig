import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Newsreader } from "next/font/google";
import { SwRegister } from "@/components/SwRegister";
import "./globals.css";

// Self-hosted at build time: no font requests at runtime, so the board works offline.
const sans = Atkinson_Hyperlegible_Next({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
const serif = Newsreader({ subsets: ["latin", "latin-ext"], variable: "--font-serif", display: "swap", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Kinig — Care begins with listening",
  description: "An accessible way for patients to express their needs when speaking is difficult.",
  applicationName: "Kinig",
  appleWebApp: { capable: true, title: "Kinig", statusBarStyle: "default" },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3200"),
  openGraph: { title: "Kinig", description: "Care begins with listening.", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Kinig: Care begins with listening." }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#244B40",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <SwRegister />
      </body>
    </html>
  );
}
