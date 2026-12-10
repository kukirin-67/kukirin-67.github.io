import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRESSBOX — Inteligentna wypożyczalnia kapsuł dla kobiet",
  description:
    "Inteligentna wypożyczalnia gotowych kapsuł stylizacyjnych dla kobiet na studniówki, spotkania biznesowe, wesela i gale — wspierana przez AI i wirtualną przymierzalnię AR.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#141417]">
        {children}
      </body>
    </html>
  );
}
