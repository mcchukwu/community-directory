import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Community Directory",
    template: "%s | Community Directory",
  },
  description:
    "A directory of local community resources: food, education, health, arts, sports and support services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <header className="site-header" aria-label="Site">
          <div className="shell header-inner">
            <Link className="brand" href="/">
              Community Directory
            </Link>
            <span className="site-badge">Sample data</span>
          </div>
        </header>
        <div className="shell">{children}</div>
      </body>
    </html>
  );
}
