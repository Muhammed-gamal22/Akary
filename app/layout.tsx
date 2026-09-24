import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import axios from "axios";
import { hexToHsl } from "@/helpers/hexToHsl";
import { AuthProvider } from "@/contexts/AuthContext";
import { CompaniesProvider } from "@/contexts/CompaniesContext";
import { BrowseProvider } from "@/contexts/BrowseContext";
import { ReactNode } from "react";
import Providers from "@/customs/Provider";
import { Toaster } from "sonner";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default async function RootLayout({ children }: {
  children: ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full  antialiased`}
    >
      <body
        className="min-h-full flex flex-col">
        <AuthProvider>
          <CompaniesProvider>
            <BrowseProvider>
              <Providers>
                {children}
                <Toaster position="top-right" richColors />
              </Providers>
            </BrowseProvider>
          </CompaniesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
