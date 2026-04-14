import { Card, CardContent } from "@/components/ui/card"
import { subsites } from "@/data/subsites"
import { div } from "framer-motion/client"

const DefaultContent = () => (
  <div className="bg-white">
    <section className="mx-auto max-w-7xl px-4  py-16 lg:px-8">
      <div className="mb-12 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
          RESLARC GROUP
        </p>
        <h2 className="mt-2 font-[cooper] text-3xl font-bold text-foreground md:text-4xl">
          The One-Stop-Shop
        </h2>
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
          for
        </p>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          GEOINT, GEOSPATIAL, GEOSCIENCES, INFORMATION SECURITY, INFORMATION
          TECHNOLOGY, ENVIRONMENTAL & HUMAN CAPACITY DEVELOPMENT
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {subsites.map((sub) => (
          <Card
            key={sub.name}
            className="group h-full border-border/50 bg-card bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <CardContent className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div>
                  <h3 className="font-[cooper] text-base font-semibold text-reslarc-gold">
                    RESLARC {sub.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{sub.tagline}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed font-sans text-muted-foreground">
                {sub.description}
              </p>
              <div className="mt-1 pl-4 font-sans">
                {sub.specializations.slice(0, 3).map((s) => (
                  <ol
                    key={s}
                    className="rounded-full list-disc text-[11px] font-medium"
                    style={{
                      backgroundColor: `${sub.color}10`,
                      color: sub.color,
                    }}
                  >
                    <li>

                    {s}
                    </li>
                  </ol>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats */}
      {/* <div className="mt-20 grid grid-cols-2 gap-8 rounded-2xl bg-gray-200/50 p-8 md:grid-cols-4 md:p-12">
        {[
          { value: "50+", label: "Active Projects" },
          { value: "12K", label: "Data Points" },
          { value: "200+", label: "Researchers" },
          { value: "35", label: "Countries" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-[cooper] font-bold text-foreground md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div> */}
    </section>
  </div>
)
export default DefaultContent
