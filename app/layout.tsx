import type { Metadata } from "next"
import "./globals.css"
import { Providers } from "./providers"
import Navbar from "@/components/home/navbar"
import Footer from "@/components/home/Footer"
import localFont from "next/font/local"

const cooper = localFont({
  src: "../public/font/cooper-black-webfont/COOPBL.woff",
  variable: "--font-cooper", // optional CSS variable
})

export const metadata: Metadata = {
  title: "RESLARC",
  description: "Official RESLARC website",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cooper.variable}`}>
      <body>
        <Navbar />
        <Providers>{children}</Providers>
        <Footer />
      </body>
    </html>
  )
}
