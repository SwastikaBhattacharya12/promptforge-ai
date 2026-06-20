import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PromptForge | AI Prompt Optimizer",
  description: "Transform simple prompts into professional AI instructions instantly with PromptForge.",
  openGraph: {
    title: "PromptForge | AI Prompt Optimizer",
    description: "Transform simple prompts into professional AI instructions instantly with PromptForge.",
    url: "https://promptforge.vercel.app",
    siteName: "PromptForge",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptForge | AI Prompt Optimizer",
    description: "Transform simple prompts into professional AI instructions instantly with PromptForge.",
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
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-primary">
        {children}
      </body>
    </html>
  );
}

