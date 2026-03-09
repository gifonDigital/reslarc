import { motion } from "framer-motion"
import { subsites } from "@/data/subsites"

interface FloatingNavProps {
  activeSubSite: string | null
  onSubSiteChange: (id: string) => void
}

const FloatingNav = ({ activeSubSite, onSubSiteChange }: FloatingNavProps) => {
  return (
    <div className="relative z-20 -mt-12 top-0 px-4 mb-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-stretch overflow-x-auto scrollbar-hide bg-white rounded-full bg-card ring-1 ring-border/50">
          {subsites.map((sub) => {
            const isActive = activeSubSite === sub.id
            return (
              <button
                key={sub.id}
                onClick={() => onSubSiteChange(sub.id)}
                className={`relative flex flex-1 flex-col items-center gap-1.5 whitespace-nowrap px-5 py-4 text-center transition-colors min-w-30 ${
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
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                    style={{ backgroundColor: sub.color }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default FloatingNav
