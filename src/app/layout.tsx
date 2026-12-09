import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdullah Chaniago | Senior QA Automation Architect",
  description:
    "Portfolio of Abdullah Chaniago, a Senior QA and Test Automation Architect specializing in CI/CD, Playwright, Appium, performance engineering, and full-stack systems.",
  keywords: [
    "Abdullah Chaniago",
    "Senior QA Automation Architect",
    "Test Automation Architect",
    "QA Engineer Indonesia",
    "TestOps",
    "CI/CD Pipeline",
    "Azure DevOps",
    "Jenkins",
    "Playwright",
    "Appium",
    "WebdriverIO",
    "NestJS",
    "Next.js",
  ],
  authors: [{ name: "Abdullah Chaniago" }],
  creator: "Abdullah Chaniago",
  applicationName: "Abdullah Chaniago Portfolio",
  category: "technology",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Abdullah Chaniago | Senior QA Automation Architect",
    description:
      "Senior QA and Test Automation Architect specializing in CI/CD, browser and mobile automation, performance engineering, and full-stack systems.",
    siteName: "Abdullah Chaniago Portfolio",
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
