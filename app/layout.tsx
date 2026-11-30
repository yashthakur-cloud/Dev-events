import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono, Geist } from "next/font/google";
import LightRays from "@/components/LightRays";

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
        <div className="absolute inset-0 right-0 top-0 z-[-1] min-h-screen ">
          <LightRays
            className="fixed inset-0 z-0"
            style={{ position: "fixed", inset: 0, zIndex: -1 }}
            raysOrigin="top-center-offset"
            raysColor="#5dfeca"
            raysSpeed={0.5}
            lightSpread={0.9}
            rayLength={1.4}
            glow={0.2}
            haze={0.25}
            followMouse={true}
            mouseInfluence={0.02}
            rayDensity={2}
            tilt={0}
            raySharpness={0.3}
            noiseAmount={0}
            distortion={0.01}
            pulsating={false}
            intro
            lightMode={false}
          />
        </div>

        <main className="relative z-10 flex min-h-screen flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
