import type { Metadata } from "next";
import { isProduction, siteUrl } from "../../site-config";
import offshoreImage from "./deck-lifting.jpg";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: "Baderin Energies Consulting",
  description: "Independent oil, gas and energy consultancy led by project lead and installation engineer Toyese Baderin.",
  alternates: { canonical: `${siteUrl}/` },
  robots: { index: isProduction, follow: isProduction },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Baderin Energies Consulting",
    title: "Baderin Energies Consulting",
    description: "Subsea engineering and offshore project support from Toyese Baderin, Project Lead and Installation Engineer.",
    url: `${siteUrl}/`,
    images: [{
      url: new URL(offshoreImage.src, siteUrl).href,
      width: offshoreImage.width,
      height: offshoreImage.height,
      alt: "Offshore lifting operations shared by Toyese Baderin",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baderin Energies Consulting",
    description: "Subsea engineering and offshore project support.",
    images: [new URL(offshoreImage.src, siteUrl).href],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
