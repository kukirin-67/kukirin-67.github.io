import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DRESSBOX — Atelier Kapsułowe AI dla Kobiet",
  description:
    "DRESSBOX to nowoczesna wypożyczalnia kapsułowych kreacji dla kobiet na studniówki, gale, wesela i spotkania biznesowe — z osobistą stylistką AI, reprezentacją sylwetek i przymierzalnią AR.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#121216]">
        {children}
      </body>
    </html>
  );
}
