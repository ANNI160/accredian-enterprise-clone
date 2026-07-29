import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Accredian Enterprise | Next-Gen Corporate Training Solutions",
  description:
    "Cultivate high-performance teams through expert learning. Accredian Enterprise offers customized corporate training programs in AI, Data Science, Product Management, and more.",
  keywords: [
    "enterprise training",
    "corporate learning",
    "AI training",
    "data science courses",
    "upskilling",
    "Accredian",
  ],
  openGraph: {
    title: "Accredian Enterprise | Next-Gen Corporate Training",
    description:
      "Cultivate high-performance teams through expert learning with customized enterprise training solutions.",
    type: "website",
    url: "https://enterprise.accredian.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)] bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
