import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

import "./globals.css";

export const metadata: Metadata = {
  title: "Yağmur Perde ve Ev Tekstili | Elazığ",
  description: "Elazığ’da perde, ev tekstili ve çeyiz ürünlerinde ölçü, dikim ve uygulama hizmeti.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        <a href="#ana-icerik" className="skip-link">İçeriğe geç</a>
        <Header />
        <div id="ana-icerik">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
