import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { subsites } from "@/data/subsites"
import { Button } from "@/components/ui/button"

interface SubSiteNavProps {
  activeSubSite: string;
  activeTab: number;
  onTabChange: (index: number) => void;
}

const SubSiteNav = ({ activeSubSite, activeTab, onTabChange }: SubSiteNavProps) => {
  const sub = subsites.find((s) => s.id === activeSubSite);

  // Update active link based on scroll position
  // useEffect(() => {
  //   if (!sub) return

  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach((entry) => {
  //         if (entry.isIntersecting) {
  //           const index = sub.navLinks.findIndex(
  //             (link) => link.toLowerCase() === entry.target.id
  //           )
  //           if (index !== -1) setActiveLink(index)
  //         }
  //       })
  //     },
  //     // Adjust rootMargin so the tab changes when the section hits the top 1/4th of the screen
  //     { rootMargin: "-20% 0px -80% 0px" } 
  //   )

  //   sub.navLinks.forEach((link) => {
  //     const el = document.getElementById(link.toLowerCase())
  //     if (el) observer.observe(el)
  //   })

  //   return () => observer.disconnect()
  // }, [sub])

  // const handleScroll = (link: string, index: number) => {
  //   setActiveLink(index)
  //   const element = document.getElementById(link.toLowerCase())
  //   if (element) {
  //     // Offset by ~120px to account for the sticky headers so content isn't hidden under them
  //     const y = element.getBoundingClientRect().top + window.scrollY - 120
  //     window.scrollTo({ top: y, behavior: "smooth" })
  //   }
  // }

  if (!sub) return null

  return (
    <div className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 lg:px-8">
        <nav className="flex items-center font-sans gap-0 overflow-x-auto no-scrollbar">
          {sub.navLinks.map((link, i) => (
            <button
              key={link}
              onClick={() => onTabChange(i)}
              className={`relative whitespace-nowrap px-4 py-3.5 text-sm font-medium transition-colors ${
                activeTab === i ? "text-reslarc-gold" : "text-mauve-800 hover:text-reslarc-gold"
              }`}
            >
              {link}
              {activeTab === i && (
                <motion.div
                  layoutId={`subnav-${activeSubSite}`}
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                  style={{ backgroundColor: sub.color }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>
        <Button
          size="sm"
          className="hidden rounded-full text-xs text-white md:flex"
          style={{ backgroundColor: sub.color }}
        >
          Explore {sub.name}
        </Button>
      </div>
    </div>
  )
}

export default SubSiteNav