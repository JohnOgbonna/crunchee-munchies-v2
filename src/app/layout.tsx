import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/core_components/navbar/navbar";
import Footer from "./components/core_components/footer/footer";
import { MotionSettings } from "./components/supporting_components/reveal";
import { themeScript } from "./lib/theme";
import { OrderProvider } from "./context/OrderContext"; // Import OrderProvider


export const metadata: Metadata = {
  title: "Crunchee Munchies",
  description: "The Best Chin-chin in The World!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The script sets the dark class before React starts, so React is told to expect a difference
    <html lang="en" className="scroll-pt-20" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <OrderProvider> {/* Wrap the entire app with OrderProvider */}
          <MotionSettings>
            <Navbar />
            {children}
            <Footer />
          </MotionSettings>
        </OrderProvider>
      </body>
    </html>
  );
}
