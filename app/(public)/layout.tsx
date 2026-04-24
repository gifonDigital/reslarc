import { Providers } from "./providers"
import Navbar from "@/components/home/navbar"
import Footer from "@/components/home/Footer"
import { GeistSans } from "geist/font/sans"
import { Roboto } from "next/font/google"
import localFont from "next/font/local"

const cooper = localFont({
  src: "../../public/font/cooper-black-webfont/COOPBL.woff",
  variable: "--font-cooper", // optional CSS variable
})

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
})

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <Providers>{children}</Providers>
      <Footer />
    </>
  )
}
