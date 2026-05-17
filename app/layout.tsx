import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/global/SmoothScroll";
import CustomCursor from "@/components/global/CustomCursor";
import WhatsAppFAB from "@/components/global/WhatsAppFAB";
import NavigationProgress from "@/components/global/NavigationProgress";
import ThemeToggle from "@/components/global/ThemeToggle";
import { EnquiryModalProvider } from "@/context/EnquiryModalContext";
import { ThemeProvider } from "@/context/ThemeContext";
import EnquiryModal from "@/components/forms/EnquiryModal";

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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shaadimahal.in",
    siteName: "Shaadi Mahal",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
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
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${cormorant.variable} ${dmSans.variable}`}>
        <ThemeProvider>
          <EnquiryModalProvider>
            <NavigationProgress />
            <SmoothScroll>
              <CustomCursor />
              <Navbar />
              <main style={{ paddingTop: "64px" }}>{children}</main>
              <Footer />
              <WhatsAppFAB />
              <ThemeToggle />
              <EnquiryModal />
            </SmoothScroll>
          </EnquiryModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
