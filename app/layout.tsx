import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const font = Roboto({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Durjoy Ghosh | Software Engineer",
  description: "Hi, I'm Durjoy Ghosh, a Software Engineer specializing in full-stack development. With expertise in React.js, Next.js, Node.js, and cloud technologies like",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.className}>
      <body>{children}</body>
    </html>
  );
}
