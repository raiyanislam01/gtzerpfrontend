import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "GreenTech Zone ERP | Demo Workspace",
  description: "A frontend-only GreenTech Zone ERP workspace demo",
  keywords: ["GreenTech Zone ERP", "ERP", "Demo Workspace", "Frontend-only"],
  authors: [{ name: "GreenTech Zone", url: "https://greentechzone.com" }],
  creator: "GreenTech Zone",
  publisher: "GreenTech Zone",
  openGraph: {
    title: "GreenTech Zone ERP | Demo Workspace",
    description: "A frontend-only GreenTech Zone ERP workspace demo",
    url: "https://greentechzone.com",
    siteName: "GreenTech Zone ERP",
    images: [
      {
        url: "https://greentechzone.com/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GreenTech Zone ERP | Demo Workspace",
    description: "A frontend-only GreenTech Zone ERP workspace demo",
    images: ["https://greentechzone.com/twitter-image.png"],
  },
  manifest: "/manifest.json",
  themeColor: "#ffffff",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
