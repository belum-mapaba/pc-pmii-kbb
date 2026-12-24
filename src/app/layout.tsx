import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PC PMII Kabupaten Bandung Barat",
  description: "Website Resmi PC Pergerakan Mahasiswa Islam Indonesia Kabupaten Bandung Barat. Sistem Digitalisasi Organisasi Kaderisasi.",
  keywords: ["PMII", "PMII Bandung Barat", "Pergerakan Mahasiswa Islam Indonesia", "Organisasi Mahasiswa Islam", "Kaderisasi"],
  authors: [{ name: "PC PMII Kabupaten Bandung Barat" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "PC PMII Kabupaten Bandung Barat",
    description: "Website Resmi PC Pergerakan Mahasiswa Islam Indonesia Kabupaten Bandung Barat",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
