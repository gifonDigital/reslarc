"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import SubscribeModal from "@/components/modals/SubscribeModal"

const upcomingEvents = [
  {
    title: "No Events Scheduled",
    date: "Coming Soon",
    location: "TBD.",
    time: "Soon",
    type: "Announcement",
    description:
      "We are actively planning our next series of events. Stay tuned for updates on upcoming conferences, workshops, and summits where RESLARC will be participating. Sign up for our newsletter to be the first to know about our future engagements and opportunities to connect with us in person.",
  },
]

const pastEvents = [
  {
    title: "DGI London 2026",
    date: "February 23-25, 2026",
    location: "London, UK",
    type: "Conference",
  },
]

const Events = () => {
  const [showModal, setShowModal] = useState(false)

  return (
    <div>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-reslarc-blue">
        {/* Background */}
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          />
        </AnimatePresence>

        <div className="relative max-w-4xl px-4 pb-32 md:ml-20 ml-0 pt-20 lg:px-8 lg:pb-40 lg:pt-28">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-3xl"
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                RESLARC - Remote Sensing and Land Resources Consultant
              </p>
              <h1 className="font-[cooper] text-4xl font-bold leading-tight tracking-wide text-reslarc-gold  md:text-5xl lg:text-6xl">
                RESLARC News
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <main>
        <section className="border-b border-border bg-muted/30 py-8">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
              Join us at conferences, workshops, and summits shaping the future
              of geospatial intelligence and environmental research.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            Upcoming Events
          </h2>
          <div className="space-y-6">
            {/* {upcomingEvents.map((event, i) => (
              <div
                key={i}
                className="group flex flex-col md:flex-row gap-6 rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg"
              >
                <div className="shrink-0 flex flex-col items-center justify-center rounded-lg bg-reslarc-gold/10 px-6 py-4 text-center md:w-32">
                  <Calendar className="h-6 w-6 text-reslarc-gold mb-1" />
                  <span className="text-xs font-medium text-reslarc-gold">
                    {event.date.split(",")[0]}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge>{event.type}</Badge>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {event.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {event.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {event.time}
                    </span>
                  </div>
                </div>
                <div className="flex items-center">
                  <button className="flex items-center gap-1 text-sm font-medium text-reslarc-gold hover:underline">
                    Register <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))} */}
            <div className="group flex flex-col md:flex-row gap-6 rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg">
              <div className="shrink-0 flex flex-col items-center justify-center rounded-lg bg-reslarc-gold/10 px-6 py-4 text-center md:w-32">
                <Calendar className="h-6 w-6 text-reslarc-gold mb-1" />
                <span className="text-xs font-medium text-reslarc-gold">
                  Coming Soon
                </span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Badge>Announcement</Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  No Events Scheduled
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We are actively planning our next series of events. Stay tuned
                  for updates on upcoming conferences, workshops, and summits
                  where RESLARC will be participating. <br /> Sign up for our
                  newsletter to be the first to know about our future
                  engagements and opportunities to connect with us in
                  person.{" "}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> TBD.
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> Soon.
                  </span>
                </div>
              </div>
              <div className="flex items-center">
                <button
                  className="flex items-center gap-1 text-sm font-medium text-reslarc-gold hover:underline"
                  onClick={() => setShowModal(true)}
                >
                 Newsletter Sign Up <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8 border-t border-border">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            Past Events
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {pastEvents.map((event, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-card p-6"
              >
                <Badge variant="outline" className="mb-3">
                  {event.type}
                </Badge>
                <h3 className="font-semibold text-foreground">{event.title}</h3>
                <div className="mt-3 flex flex-col gap-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {event.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {event.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SubscribeModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}

export default Events
