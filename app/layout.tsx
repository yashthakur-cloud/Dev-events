import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono, Geist } from "next/font/google";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";

import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEvent",
  description: "A Hub for Every Dev Event you mustn't miss",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        schibstedGrotesk.variable,
        martianMono.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body>
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20">
          <LightRays 
            rayLength={1}
            glow={0.08}
            haze={0.25}
            raysColor="#5dfeca"
            followMouse={true}
            mouseInfluence={0.02}
            rayDensity={2}
            tilt={0}
            raySharpness={0.1}
            noiseAmount={0}
            distortion={0.01}
            pulsating={false}
            intro
            lightMode={false}
          />
        </div>

        <Navbar />

        <main className="relative z-10 flex min-h-screen flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
