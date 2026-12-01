import type { Metadata } from "next";
import localFont from "next/font/local";
import { Roboto } from "next/font/google";

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

import "./globals.css";

const canela = localFont({
  src: "./fonts/canela/Canela-Regular.woff2",
  variable: "--font-canela",
  weight: "400",
  display: "swap",
});

const titilliumWeb = localFont({
  src: "./fonts/titillium-web/TitilliumWeb-Regular.woff2",
  variable: "--font-titillium-web",
  weight: "400",
  display: "swap",
});

const rtRondelle = localFont({
  src: "./fonts/rt-rondelle/rt-rondelle-regular.woff2",
  variable: "--font-rt-rondelle",
  weight: "400",
  display: "swap",
});

const wulkanDisplay = localFont({
  src: "./fonts/wulkan-display/Wulkan-Display-Medium.woff2",
  variable: "--font-wulkan-display",
  weight: "500",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Belmont Global",
  description: "Plataforma de Investimento Alternativo Global",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={[
        canela.variable, 
        titilliumWeb.variable,
        rtRondelle.variable, 
        wulkanDisplay.variable,
        roboto.variable,
        "h-full", 
        "antialiased",
      ].join(" ")}
    >
      <body className="flex min-h-full flex-col">
        <Header />

        <div className="flex min-h-0 flex-1 flex-col">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}
