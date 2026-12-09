import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Private Engineering Dossier",
  description: "Private portfolio accessible via direct invitation link.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0a0a0a] text-[#ededed] antialiased selection:bg-[#ededed] selection:text-[#0a0a0a] font-sans">
        {children}
      </body>
    </html>
  );
}
