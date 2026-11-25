import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "@/components/Header.css";
import "@/components/Hero.css";
import "@/components/Projects.css";
import "@/components/Footer.css";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: "400",
});

const description =
  "Ik bouw snelle, toegankelijke websites voor kleine bedrijven en bureaus.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ibrahymy.nl"),
  title: "Portfolio",
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Mohamed El Ibrahymy",
    description,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${archivo.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
