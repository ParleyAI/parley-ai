import "@/styles/globals.css";
import {
  ClerkProvider,
} from '@clerk/nextjs'
import { type Metadata } from "next";
import { Geist } from "next/font/google";
import { Toaster } from "@/components/ui/sonner"

import { TRPCReactProvider } from "@/trpc/react";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "ParleyAI - Gain more sales with AI negotiation",
  description: "ParleyAI is a negotiation platform that uses AI to help you negotiate better deals and win more sales.",
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "apple-touch-icon", url: "/apple-touch-icon.png" },
    { rel: "icon", url: "/logo.png" },
  ],
  openGraph: {
    title: "ParleyAI - Gain more sales with AI negotiation",
    description: "ParleyAI is a negotiation platform that uses AI to help you negotiate better deals and win more sales.",
    url: "https://parleyai.net",
    siteName: "ParleyAI",
    type: "website",
  },
  robots: {
    follow: true,
    index: true,
  }
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="">
        <ClerkProvider>
          <TRPCReactProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange>
              {children}
              <Toaster />
            </ThemeProvider>
          </TRPCReactProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
