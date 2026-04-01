import type { Metadata } from "next"
import { GeistSans } from 'geist/font/sans';
import { Roboto } from "next/font/google";
import "./globals.css"
import { Providers } from "./providers"
import Navbar from "@/components/home/navbar"
import Footer from "@/components/home/Footer"
import localFont from "next/font/local"

const cooper = localFont({
  src: "../public/font/cooper-black-webfont/COOPBL.woff",
  variable: "--font-cooper", // optional CSS variable
})

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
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
    <html lang="en" className={`${cooper.variable} ${GeistSans.variable} ${roboto.variable}`}>
      <body>
        <Navbar />
        <Providers>{children}</Providers>
        <Footer />
      </body>
    </html>
  )
}
