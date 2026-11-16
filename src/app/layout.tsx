import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider, themeInitScript } from "@/components/theme/ThemeProvider";
import { getProgramConfig } from "@/lib/api";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PPDS Ilmu Bedah Saraf FK USK - RSUD dr. Zainoel Abidin",
  description:
    "Program Studi Spesialis Bedah Saraf Fakultas Kedokteran Universitas Syiah Kuala - Pusat pendidikan bedah saraf unggulan regional & nasional dengan kurikulum 5 tahun, 6 divisi sub-spesialisasi, dan fasilitas wet-lab canggih di Banda Aceh.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = await getProgramConfig();

  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 selection:bg-cyan-500 selection:text-black transition-colors duration-150">
        <ThemeProvider>
          <Navbar config={config} />
          <main className="flex-1">{children}</main>
          <Footer config={config} />
        </ThemeProvider>
      </body>
    </html>
  );
}
