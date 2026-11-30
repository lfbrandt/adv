import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";

import "@/styles/main.scss";

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  metadataBase: site.url ?? null,
  robots: { index: Boolean(site.url), follow: Boolean(site.url) },
  icons: {
    icon: "/brand/logo-fundo-azul.jpg",
  },
};


type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang={site.language} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
