import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Habesha Restaurang & Kaffe | Jönköping",
  description:
    "Autentisk etiopisk och eritreansk mat, färsk injera och etiopiskt kaffe i Jönköping. 4,8 av 32 recensioner. Vegetariskt, glutenfritt och varm hospitality.",
  keywords: [
    "etiopisk mat Jönköping",
    "eritreansk restaurang",
    "injera",
    "doro wat",
    "Habesha",
    "etiopiskt kaffe",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
