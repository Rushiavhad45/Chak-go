import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./brand.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealController from "@/components/RevealController";

export const metadata: Metadata = {
  title: {
    default: "Chak & Go · Homemade healthy snacks",
    template: "%s · Chak & Go",
  },
  description:
    "Healthy snacks made from dates, nuts and seeds. Energy bars and date bites, homemade in small batches. No refined sugar. Delivered across India. Bas Chak and Go.",
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/apple-touch-icon.png",
  },
  openGraph: {
    title: "Chak & Go · Homemade healthy snacks",
    description: "Dates, nuts, seeds, a little desi ghee. Made in our kitchen, not a factory.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#CF5033",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const prePaint = `(function(){try{var d=document.documentElement,t=localStorage.getItem('cg-theme'),a=localStorage.getItem('cg-accent');if(t)d.setAttribute('data-theme',t);if(a)d.setAttribute('data-accent',a);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-accent="terracotta" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      </head>
      <body>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
          <RevealController />
        </ThemeProvider>
      </body>
    </html>
  );
}
