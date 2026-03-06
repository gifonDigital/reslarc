import { subsites } from "@/data/subsites"
import Image from "next/image"
import Logo from "@/public/logo/head.svg"

const Footer = () => (
  <footer className="border-t border-border bg-muted/30">
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <Image
              src={Logo}
              alt="icon"
              className="lg:h-12 lg:w-48 h-16 w-40"
            />
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            A unified digital ecosystem driving innovation, research, and
            conservation across the globe.
          </p>
        </div>

        {/* Platforms */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Groups
          </h4>
          <ul className="space-y-2">
            {subsites.map((s) => (
              <li key={s.id}>
                <a
                  href="#"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Resources
          </h4>
          <ul className="space-y-2">
            {[
              "Documentation",
              "API Reference",
              "Publications",
              "Open Data",
            ].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Organization */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Organization
          </h4>
          <ul className="space-y-2">
            {["About Us", "Careers", "Partners", "Contact"].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Legal
          </h4>
          <ul className="space-y-2">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} RESLARC. All rights reserved.
      </div>
    </div>
  </footer>
)

export default Footer
