import { useState } from "react"
import { motion } from "framer-motion"
import { subsites } from "@/data/subsites"
import { Button } from "@/components/ui/button"

interface SubSiteNavProps {
  activeSubSite: string
}

const SubSiteNav = ({ activeSubSite }: SubSiteNavProps) => {
  const sub = subsites.find((s) => s.id === activeSubSite)
  const [activeLink, setActiveLink] = useState(0)

  if (!sub) return null

  return (
    <div className="sticky top-14 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 lg:px-8">
        <nav className="flex items-center gap-0 overflow-x-auto no-scrollbar">
          {sub.navLinks.map((link, i) => (
            <button
              key={link}
              onClick={() => setActiveLink(i)}
              className={`relative whitespace-nowrap px-4 py-3.5 text-sm font-medium transition-colors ${
                activeLink === i
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link}
              {activeLink === i && (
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
          className="hidden rounded-full text-xs md:flex"
          style={{ backgroundColor: sub.color }}
        >
          Explore {sub.name}
        </Button>
      </div>
    </div>
  )
}

export default SubSiteNav
