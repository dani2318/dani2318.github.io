import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "../styles/variables.css";
import "../styles/global.css";
import "../styles/components.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "dani2318 — systems & web developer",
  description: "CS student building voice, networking, and low-level software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body>{children}</body>
    </html>
  );
}