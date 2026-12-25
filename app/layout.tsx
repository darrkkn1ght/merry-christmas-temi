import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Merry Christmas, Temi ✨",
  description: "A quiet winter wish made for Lady Temi.",
  openGraph: {
    title: "Merry Christmas, Temi ✨",
    description: "Tap the ribbon to unwrap your Christmas wish.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#DFC086] selection:text-[#0B1210]">
        {children}
      </body>
    </html>
  );
}
