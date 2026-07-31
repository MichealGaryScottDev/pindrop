import Link from "next/link";
import { TextReveal } from "@/components/lib-ary/text-reveal/TextReveal";
import { Button } from "@/components/lib-ary/button/Button";
import { Icons } from "@/components/lib-ary/icons/Icons";
import { PaperHeader } from "@/components/PaperHeader";
import { PaperFooter } from "@/components/PaperFooter";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20">
      <PaperHeader />

      {/* Hero — editorial typographic */}
      <section className="flex flex-col items-center text-center mt-20 mb-28">
        {/* Logo mark — oversized circular pin */}
        <div className="mb-10">
          <img
            src="/logo.svg"
            alt="PinDrop"
            className="w-24 h-24 sm:w-28 sm:h-28 opacity-90"
          />
        </div>

        <TextReveal
          mode="word"
          as="h1"
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-tight"
        >
          PinDrop
        </TextReveal>

        <p className="mt-5 text-lg sm:text-xl text-muted-foreground max-w-md leading-relaxed">
          Curate trips, one pin at a time
        </p>

        {/* Action lives below the fold — no button in hero as per editorial archetype */}
      </section>

      {/* Section: A New Way to Keep Your Travels */}
      <section className="mb-24">
        <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase mb-3">
          Why PinDrop
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-5 leading-snug">
          A New Way to Keep Your Travels
        </h2>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
          Visual bookmarking built for travelers. Every pin holds a photo, a
          note, and a moment — not just a dot on a map.
        </p>

        {/* Visual beat: large pin icon with soft paper collage feel */}
        <div className="bg-white/80 rounded-xl border border-border p-8 flex items-center justify-center">
          <Icons.MapPin size={96} className="text-primary opacity-80" />
        </div>

        <div className="mt-8">
          <Button asChild variant="primary" size="lg">
            <Link href="/tool">Start Exploring</Link>
          </Button>
        </div>
      </section>

      {/* Section: Pin It, Relive It — three connected paper cards */}
      <section className="mb-24">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-4">
          Pin It, Relive It
        </h2>
        <p className="text-muted-foreground text-base mb-8">
          Save a memory in three simple steps.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-0 relative">
          {/* Dotted connecting line (CSS-only, simulates the editorial beat) */}
          <div className="hidden sm:block absolute top-8 left-[17%] right-[17%] h-px border-t border-dashed border-primary/40" />

          {[
            { step: "1", label: "Photo", desc: "Snap or upload a shot of the spot." },
            { step: "2", label: "Note", desc: "Jot down why it mattered." },
            { step: "3", label: "Tag", desc: "Mark it: café, viewpoint, hidden gem." },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white/80 rounded-xl border border-border p-6 flex flex-col items-center text-center relative"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-sm font-semibold mb-4">
                {item.step}
              </span>
              <h3 className="font-semibold text-foreground mb-2">{item.label}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section: Your Journeys, Mapped */}
      <section className="mb-24">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-4">
          Your Journeys, Mapped
        </h2>
        <p className="text-muted-foreground text-base mb-8">
          See your pins on an interactive map and turn them into shareable routes.
        </p>

        <div className="bg-white/80 rounded-xl border border-border p-8 flex flex-col items-center">
          {/* Abstract paper-map visual beat — we use a large MapPin icon + dashed line */}
          <div className="flex items-center gap-8 mb-6">
            <Icons.MapPin size={48} className="text-primary" />
            <div className="w-24 h-px border-t-2 border-dashed border-primary/50" />
            <Icons.MapPin size={48} className="text-primary" />
          </div>
          <p className="text-sm text-muted-foreground italic">
            Connected by memory, not just roads.
          </p>
        </div>
      </section>

      {/* Section: Find Any Moment, Instantly */}
      <section className="mb-24">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-4">
          Find Any Moment, Instantly
        </h2>
        <p className="text-muted-foreground text-base mb-8">
          Filter by tag, date, or mood. Every pin is just a tap away.
        </p>

        <div className="bg-white/80 rounded-xl border border-border p-8 flex flex-wrap gap-4 justify-center items-center">
          <span className="inline-flex items-center px-4 py-2 rounded-full border border-border text-sm font-medium text-muted-foreground bg-white">
            #café
          </span>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium">
            #viewpoint
          </span>
          <span className="inline-flex items-center px-4 py-2 rounded-full border border-border text-sm font-medium text-muted-foreground bg-white">
            #hidden-gem
          </span>
          <Icons.Search size={20} className="text-muted-foreground ml-4" />
        </div>
      </section>

      <PaperFooter />
    </div>
  );
}