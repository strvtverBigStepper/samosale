import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://samosale.ru"),
  title: "SAMOSALE для ресторанов — возвращайте гостей чаще",
  description: "Программа лояльности и автоматические коммуникации для ресторанов, кафе и сетей. Посмотрите возможности SAMOSALE и откройте демонстрационный сценарий.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "SAMOSALE для ресторанов", description: "Помогайте гостям возвращаться с программой лояльности и автоматическими коммуникациями.", type: "website", locale: "ru_RU", images: [{ url: "/og.svg", width: 1200, height: 630, alt: "SAMOSALE — лояльность для ресторанов" }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
