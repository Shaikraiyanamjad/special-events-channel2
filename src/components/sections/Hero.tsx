import { motion } from "motion/react";
import { SITE } from "@/lib/site";
import heroImg from "@/assets/show-gala.jpg";

export function Hero() {
  return (
    <section className="relative bg-background">
      {/* Fullscreen visual */}
      <div className="relative h-[88svh] min-h-[600px] w-full overflow-hidden">
        <motion.img
          src={heroImg}
          alt="Cinematic conference stage"
          width={1920}
          height={1280}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/30" />

        {/* Hero overlay content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12">
          <div className="max-w-3xl w-full text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3 sm:space-y-4 md:space-y-5"
            >
              <h2 className="font-display text-[clamp(1.75rem,5vw,3.5rem)] text-white leading-tight text-balance">
                Live from the World's Most Influential Events
              </h2>
              <p className="text-[clamp(0.875rem,2vw,1.125rem)] text-white/80 max-w-2xl mx-auto text-pretty leading-relaxed">
                Real-time coverage, behind-the-scenes insights, and exclusive access to industry-shaping moments.
              </p>
              <div className="pt-2 sm:pt-4 flex flex-wrap gap-2 sm:gap-3 justify-center">
                <button className="inline-flex items-center gap-2 rounded-full bg-white text-ink px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold hover:bg-accent hover:text-accent-foreground transition-colors">
                  Watch Live
                  <span>→</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-4 sm:bottom-8 mx-auto max-w-[1600px] px-4 sm:px-5 md:px-8 flex items-end justify-between text-white/85 text-[0.65rem] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em]">
          <span>Reel · 2026</span>
          <span className="flex items-center gap-1 sm:gap-2">
            Sound off
            <span className="inline-flex h-5 sm:h-7 w-5 sm:w-7 items-center justify-center rounded-full border border-white/40 text-sm">🔇</span>
          </span>
        </div>
      </div>

      {/* Two-column intro block — Momentum signature */}
      <div className="mx-auto max-w-[2000px] px-5 sm:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-end">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="display-xl text-[clamp(2.8rem,7.5vw,7.5rem)]"
          >
            We are Special Events Channel
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="md:pb-3"
          >
            <h2 className="font-display text-2xl sm:text-3xl text-balance">
              We are the modern-day experiential media company.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-foreground/70 max-w-xl text-pretty">
              In a world that's becoming more artificial, we deliver experiences,
              broadcasts and stories that make brands matter more — from the floor of
              every conference, lounge and keynote we cover.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#what-we-do" className="pill-btn">
                Learn More
                <span className="pill-arrow">→</span>
              </a>
              <a href={`mailto:${SITE.emails[1]}`} className="pill-btn" style={{ background: "var(--ink)", color: "var(--background)" }}>
                Contact Us
                <span className="pill-arrow">→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
