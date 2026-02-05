import { ConvexClientProvider } from "@/components/convex-provider";
import { DeviceProvider } from "@/components/device_context";
import { Toaster } from "@/components/ui/sonner";
import "@/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";

export const metadata: Metadata = {
  title: "NSYNK - Networked SYNC Kernel",
  description: "Real-time, device-to-device synchronization for text and files",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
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
      <body>
        <ConvexClientProvider>
          <DeviceProvider>
            <Toaster position="top-center" />
            {children}
          </DeviceProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
