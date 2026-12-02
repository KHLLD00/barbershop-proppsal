import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { shop } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${shop.name} | Barber in Wuse 2, Abuja`, template: `%s | ${shop.name}` },
  description: shop.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
