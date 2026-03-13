import { motion } from "framer-motion"
import { subsites } from "@/data/subsites"
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface FloatingNavProps {
  activeSubSite: string | null
  onSubSiteChange: (id: string) => void
}

const FloatingNav = ({ activeSubSite, onSubSiteChange }: FloatingNavProps) => {
  const navRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    const el = navRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1)
  }

  const scroll = (dir: "left" | "right") => {
    navRef.current?.scrollBy({
      left: dir === "left" ? -200 : 200,
      behavior: "smooth",
    })
    setTimeout(checkScroll, 300)
  }

  useEffect(() => {
    const el = navRef.current
    if (!el) return
    checkScroll()
    el.addEventListener("scroll", checkScroll)
    window.addEventListener("resize", checkScroll)
    return () => {
      el.removeEventListener("scroll", checkScroll)
      window.removeEventListener("resize", checkScroll)
    }
  }, [])
  return (
    <div className="relative z-20 -mt-12 top-0 px-4 mb-8">
      <div className="mx-auto max-w-4xl relative">
        {/* Left arrow */}
        <button
          onClick={() => scroll("left")}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 w-8 h-8 rounded-full bg-white ring-1 ring-border/50 shadow-md flex items-center justify-center transition-all duration-200 ${
            canScrollLeft
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Scrollable nav — no scrollbar */}
        <div
          ref={navRef}
          className="flex items-stretch overflow-x-auto bg-white rounded-full bg-card ring-1 ring-border/50 nav-scroll"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <style>{`.nav-scroll::-webkit-scrollbar { display: none; }`}</style>
          {subsites.map((sub) => {
            const isActive = activeSubSite === sub.id
            return (
              <button
                key={sub.id}
                onClick={() => onSubSiteChange(sub.id)}
                className={`relative flex flex-1 flex-col items-center gap-1.5 whitespace-nowrap min-w-40 px-4 py-4 text-center transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="text-xl">{sub.icon}</span>
                <span className="text-xs font-semibold">{sub.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="floating-indicator"
                    className="absolute inset-0.5 rounded-full z-0"
                    style={{  boxShadow: `0 0 0 2px ${sub.color}`, backgroundColor: `${sub.color}10` }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll("right")}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 w-8 h-8 rounded-full bg-white ring-1 ring-border/50 shadow-md flex items-center justify-center transition-all duration-200 ${
            canScrollRight
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  )
}

export default FloatingNav
