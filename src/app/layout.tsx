import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/Themecontext";

export const metadata: Metadata = {
  title: "Next Email Auth",
  description: "Full stack auth with Next.js, MongoDB and Nodemailer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
