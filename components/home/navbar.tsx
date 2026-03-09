"use client"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import Logo from "../../public/logo/head.svg"
import { Menu, X, ChevronDown } from "lucide-react"

const navItems = [
  {
    label: "About",
    children: [],
  },
  {
    label: "Group",
    children: [],
  },
  {
    label: "Partners",
    children: [],
  },
  {
    label: "Projects",
    children: [],
  },
  {
    label: "News",
    children: ["Events", "Media Resources", "Gallery"],
  },
  {
    label: "Services",
    children: [],
  },
]

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const hasChildren = (item: (typeof navItems)[0]) => item.children.length > 0

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex">
          {/* <span className="font-[cooper] text-lg font-bold tracking-tight text-foreground">
            RESLARC
          </span> */}
          <Image src={Logo} alt="icon" className="lg:h-12 lg:w-48 h-16 w-40" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() =>
                hasChildren(item) && setOpenDropdown(item.label)
              }
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={`/${item.label.toLowerCase().replace(/ /g, "-")}`}
                className="flex items-center gap-1 px-4 py-2 text-sm text-foreground/70 hover:text-white hover:bg-yellow-500 transition-colors rounded-md"
              >
                {item.label}
                {hasChildren(item) && (
                  <ChevronDown className="w-3.5 h-3.5 opacity-50" />
                )}
              </Link>

              {hasChildren(item) && openDropdown === item.label && (
                <div className="absolute top-full left-0 pt-1 z-50">
                  <div className="bg-white border border-border rounded-md shadow-lg py-1 min-w-45">
                    {item.children.map((child) => (
                      <Link
                        key={child}
                        href={`/${child.toLowerCase().replace(/ /g, "-")}`}
                        className="block px-4 py-2 text-sm text-foreground/70 hover:bg-yellow-500 hover:text-white transition-colors"
                      >
                        {child}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-background border-b border-border max-h-[80vh] overflow-y-auto">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                {hasChildren(item) ? (
                  <>
                    <button
                      className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === item.label ? null : item.label,
                        )
                      }
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openDropdown === item.label && (
                      <div className="pl-4 space-y-1 pb-2">
                        {item.children.map((child) => (
                          <Link
                            key={child}
                            href={`/${child.toLowerCase().replace(/ /g, "-")}`}
                            className="block py-1.5 text-sm text-muted-foreground hover:text-foreground"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={`/${item.label.toLowerCase().replace(/ /g, "-")}`}
                    className="block py-2 text-sm font-medium text-foreground"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
