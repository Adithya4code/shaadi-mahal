import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/global/SmoothScroll";
import CustomCursor from "@/components/global/CustomCursor";
import WhatsAppFAB from "@/components/global/WhatsAppFAB";
import PageTransition from "@/components/global/PageTransition";
import { EnquiryModalProvider } from "@/context/EnquiryModalContext";
import EnquiryModal from "@/components/forms/EnquiryModal";
import LoadingScreen from "@/components/global/LoadingScreen";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Shaadi Mahal — Wedding Planners & Decor | Bangalore",
    template: "%s | Shaadi Mahal",
  },
  description:
    "Bangalore's finest wedding management studio. Floral décor, lighting design, mehendi, catering coordination and full planning for your perfect wedding.",
  keywords: [
    "wedding planners bangalore",
    "wedding decorators bangalore",
    "shaadi mahal",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shaadimahal.in",
    siteName: "Shaadi Mahal",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shaadi Mahal — Where love becomes a legend",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${dmSans.variable}`}>
        <EnquiryModalProvider>
          <SmoothScroll>
            <CustomCursor />
            <LoadingScreen />
            <Navbar />
            <main style={{ paddingTop: "64px" }}>
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <WhatsAppFAB />
            <EnquiryModal />
          </SmoothScroll>
        </EnquiryModalProvider>
      </body>
    </html>
  );
}
