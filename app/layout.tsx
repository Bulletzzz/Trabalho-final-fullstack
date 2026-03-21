import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/organisms/Sidebar";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BusCall",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={montserrat.className}>
        <Sidebar />
        <div className="fixed top-0 left-50 w-[calc(100%-200px)] min-h-screen bg-[#e6e6e6]">
          {children}
        </div>
      </body>
    </html>
  );
}