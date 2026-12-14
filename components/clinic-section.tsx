"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ArrowRight, CalendarCheck, MessageCircle, BellRing, Star } from "lucide-react"
import { CalendlyModal } from "./calendly-modal"

const features = [
  {
    icon: MessageCircle,
    title: "Answers in seconds, 24/7",
    description: "Enquiries get a reply at 9pm, not 9am — before patients book somewhere else.",
  },
  {
    icon: CalendarCheck,
    title: "Books appointments",
    description: "Patients pick a time and confirm without waiting on your front desk.",
  },
  {
    icon: BellRing,
    title: "Reminders & follow-up",
    description: "Reminders cut no-shows, and quiet enquiries get followed up automatically.",
  },
  {
    icon: Star,
    title: "Review requests",
    description: "Happy patients are asked for reviews while the experience is fresh.",
  },
]

export function ClinicSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false)

  return (
    <>
      <section id="clinics" ref={ref} className="relative py-20 sm:py-24 lg:py-32 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-xs sm:text-sm text-muted-foreground uppercase tracking-widest">
              (For Dental &amp; Aesthetic Clinics)
            </span>
            <h2 className="mt-3 sm:mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Smart websites for dental &amp; aesthetic <span className="text-[#4B1E78]">clinics</span>
            </h2>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Your patients enquire at 9pm. Your front desk replies at 9am. By then, they&apos;ve booked somewhere
              else.
            </p>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              We install a smart website that answers enquiries in seconds, books appointments, sends reminders,
              follows up with patients who went quiet, and asks for reviews — 24/7, while your team treats patients.
              Not a brochure. A system that works while you sleep.
            </p>
          </motion.div>

          <div className="mt-10 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-[#4B1E78]/50 hover:shadow-xl hover:shadow-[#4B1E78]/10 transition-all duration-500"
              >
                <div className="inline-flex p-2.5 sm:p-3 rounded-xl mb-4 sm:mb-6 bg-[#4B1E78]/10">
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#4B1E78]" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-card-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 sm:mt-14 rounded-2xl bg-gradient-to-br from-[#4B1E78] to-[#2E0F4F] p-6 sm:p-10 lg:p-12"
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
              <div className="flex-1 space-y-3">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Founding offer: 3 clinics in Lagos &amp; Abuja
                </h3>
                <p className="text-white/70 leading-relaxed">
                  We&apos;re taking 3 dental and aesthetic clinics at founding terms — ₦750,000 setup + ₦120,000/month
                  — in exchange for a testimonial and permission to publish your results. One extra implant or
                  injectable patient covers the monthly fee.
                </p>
                <p className="text-sm text-white/50">
                  Booking, reminders and follow-up only — no clinical advice. Patient data handled with care.
                </p>
              </div>
              <div className="shrink-0 space-y-3 text-center lg:text-left">
                <button
                  onClick={() => setIsCalendlyOpen(true)}
                  className="group inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-10 py-4 sm:py-5 text-base sm:text-lg font-medium text-[#4B1E78] bg-white rounded-full hover:bg-[#B9A7D6] transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 touch-manipulation"
                >
                  Book a demo
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-sm text-white/60">See the system book a patient live. No pitch deck, no pressure.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </>
  )
}
