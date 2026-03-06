"use client"

import DefaultContent from "@/components/home/DefaultContent"
import HeroSection from "@/components/home/HeroSection"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <DefaultContent />
    </div>
  )
}
