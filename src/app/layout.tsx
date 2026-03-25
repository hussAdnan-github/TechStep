import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechStep - منصة تعلم تقنية المعلومات",
  description: "منصة متكاملة لتعلم تقنية المعلومات وتطوير المسيرة المهنية",
};

import { Providers } from "@/components/Providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet" />
      </head>
      <body className="bg-[#060e20] text-[#dee5ff] antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
