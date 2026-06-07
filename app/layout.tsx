import type { Metadata } from "next"
import { Syne, DM_Mono, Geist } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
})

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Trading Portfolio",
  description: "Professional day trader — consistent returns, systematic edge.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
<html
  lang="en"
  className={cn("dark", syne.variable, dmMono.variable, geist.variable)}>
          <body className="">
        {children}
      </body>
    </html>
  )
}