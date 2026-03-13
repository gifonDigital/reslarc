"use client"

import { useState } from "react"
import SubSiteNav from "@/components/SubSiteNav"
import SubSiteContent from "@/components/SubSiteContent"
import FloatingNav from "@/components/FloatingNav"
import HeroSection from "@/components/home/HeroSection"
import GroupsHero from "./components/GroupsHero"

const Groups = () => {
  const [activeSubSite, setActiveSubSite] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState(0)

  const handleSubSiteChange = (id: string) => {
    setActiveSubSite((prev) => {
      if (prev === id) return null
      setActiveTab(0)
      return id
    })
  }

  return (
    <main>
      <GroupsHero activeSubSite={activeSubSite} />
      <FloatingNav
        activeSubSite={activeSubSite}
        onSubSiteChange={handleSubSiteChange}
      />
              {activeSubSite && (
          <SubSiteNav
            activeSubSite={activeSubSite}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        )}
        <SubSiteContent activeSubSite={activeSubSite} activeTab={activeTab} />
    </main>
  )
}

export default Groups
