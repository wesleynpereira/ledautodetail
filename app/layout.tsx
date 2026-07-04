import type { Metadata } from "next";
import { Rajdhani, Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { business } from "@/data/business";
import { localBusinessSchema } from "@/lib/schema";
import "./globals.css";

const display = Rajdhani({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(`https://${business.domain}`),
  title: {
    default: "LED Auto Detailing | Auto, Boat & Aircraft Detailing in Thomaston, CT",
    template: "%s | LED Auto Detailing",
  },
  description: business.description,
  keywords: [
    "auto detailing Thomaston CT",
    "car detailing Litchfield County",
    "boat detailing Connecticut",
    "aircraft detailing Connecticut",
    "paint correction Thomaston",
    "ceramic coating Connecticut",
  ],
  openGraph: {
    title: "LED Auto Detailing | Thomaston, CT",
    description: business.description,
    url: `https://${business.domain}`,
    siteName: "LED Auto Detailing",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
