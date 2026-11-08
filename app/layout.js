import { Montserrat, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Store from "@/components/Store";


const montserrat = Montserrat({
  weight:['100','200','300','400','500','600','700','800','900'],
  subsets: ['latin'],
})

const cormorant = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata = {
  title: "Kristi - All in one Fashion Store",
  description:
    "Kristi is an all in one fashion store for gents, ladies suits, bags and watches, and shoes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.className} ${cormorant.variable} relative bg-cream text-ink antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <Store>{children}</Store>
      </body>
    </html>
  );
}
