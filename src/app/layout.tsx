import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MockupGen - App Store Screenshot Generator",
  description: "Create beautiful App Store screenshots and mockups for your iOS and Android apps",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
