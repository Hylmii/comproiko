import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import AnimatedBackground from "./components/AnimatedBackground";
import LayoutClient from "./components/LayoutClient";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <title>Ikodio - Limitless Innovation</title>
        <meta name="description" content="Ikodio - Limitless Innovation in technology and digital solutions" />
        <link rel="icon" href="/logoikodio.png" />
      </head>
      <LayoutClient
        geistSans={geistSans.variable}
        geistMono={geistMono.variable}
      >
        <LoadingScreen />
        <AnimatedBackground />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <Footer />
      </LayoutClient>
    </html>
  );
}
