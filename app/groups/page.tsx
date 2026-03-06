"use client"

import { useState } from "react"
import SubSiteNav from "@/components/SubSiteNav"
import SubSiteContent from "@/components/SubSiteContent"
import FloatingNav from "@/components/FloatingNav"
import HeroSection from "@/components/home/HeroSection"
import GroupsHero from "./components/GroupsHero"

const Groups = () => {
  const [activeSubSite, setActiveSubSite] = useState<string | null>(null)

  const handleSubSiteChange = (id: string) => {
    setActiveSubSite((prev) => (prev === id ? null : id))
  }

  return (
    <main>
      <GroupsHero activeSubSite={activeSubSite} />
      <FloatingNav
        activeSubSite={activeSubSite}
        onSubSiteChange={handleSubSiteChange}
      />
      {activeSubSite && <SubSiteNav activeSubSite={activeSubSite} />}
      <SubSiteContent activeSubSite={activeSubSite} />
    </main>
  )
}

export default Groups
