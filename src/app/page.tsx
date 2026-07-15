import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import {
  Calendar,
  Check,
  Image as ImageIcon,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Truck,
} from "lucide-react";

const BUSINESS_NAME = "Pumpkin and Boo";
const PHONE = "262-629-0178";
const PHONE_HREF = "tel:+12626290178";
const EMAIL = "kanchiryan@gmail.com";

const packages = [
  {
    name: "Starter",
    price: "$179",
    description: "A simple, tasteful display for a smaller porch or entryway.",
    features: [
      "3 pumpkins, mixed sizes",
      "1 hay bale",
      "Seasonal accent florals",
      "Delivery & setup included",
      "Pickup after the season ends",
    ],
    highlighted: false,
  },
  {
    name: "Classic",
    price: "$289",
    description: "Our most popular display — full, layered, and photo-ready.",
    features: [
      "6–8 pumpkins, mixed sizes & colors",
      "2 hay bales + corn stalks",
      "Seasonal accent florals & signage",
      "Delivery, styling & setup included",
      "Pickup after the season ends",
    ],
    highlighted: true,
  },
  {
    name: "Grand",
    price: "$459",
    description: "A large, showstopping display for wide porches or storefronts.",
    features: [
      "12+ pumpkins, premium varieties",
      "3+ hay bales, corn stalks & mums",
      "Custom color palette to match your home",
      "Delivery, styling & setup included",
      "Mid-season refresh + pickup",
    ],
    highlighted: false,
  },
  {
    name: "Custom Design",
    price: "From $600",
    description: "Fully custom, for large properties, events, or businesses.",
    features: [
      "Fully custom scale & design",
      "Premium pumpkins & seasonal decor",
      "On-site design consultation",
      "Priority scheduling",
      "Dedicated support through the season",
    ],
    highlighted: false,
  },
];

const coachingOptions = [
  {
    title: "1:1 Strategy Call",
    price: "$150",
    duration: "60 minutes",
    description:
      "A focused call to map out how to start your own seasonal porch delivery business — pricing, sourcing, and booking your first clients.",
  },
  {
    title: "Full Launch Coaching",
    price: "$650",
    duration: "4 sessions",
    description:
      "Ongoing support across a full season — from setting up your offer and pricing to managing delivery logistics as you grow.",
  },
];

function PhotoPlaceholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/30 bg-gradient-to-br from-primary/15 via-accent/50 to-secondary p-6 text-center",
        className
      )}
    >
      <ImageIcon className="h-8 w-8 text-primary/50" />
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Under construction notice */}
      <div className="bg-muted px-6 py-2 text-center text-xs font-medium text-muted-foreground">
        This site is currently under development — content, pricing, and photos are subject to change.
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <Sparkles className="h-5 w-5 text-primary" />
            {BUSINESS_NAME}
          </span>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            <a href="#gallery" className="transition-colors hover:text-foreground">
              Gallery
            </a>
            <a href="#packages" className="transition-colors hover:text-foreground">
              Packages
            </a>
            <a href="#about" className="transition-colors hover:text-foreground">
              About
            </a>
            <a href="#contact" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button render={<a href="#packages" />}>Book Now</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
              Concierge Pumpkin Delivery
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              We bring the fall porch of your dreams — no work required.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Tell us your style, pick a package, and we&apos;ll deliver,
              style, and set up your seasonal porch display from start to
              finish. All you have to do is enjoy it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button size="lg" render={<a href="#packages" />}>
                See Packages
              </Button>
              <Button size="lg" variant="outline" render={<a href="#contact" />}>
                Get In Touch
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/hero.jpg"
              alt="A beautifully decorated adobe-style home entrance with layered pumpkin displays"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Announcement banner */}
      <div className="bg-primary px-6 py-3 text-center text-sm font-semibold tracking-wide text-primary-foreground">
        FALL 2026 BOOKING IS NOW OPEN — RESERVE YOUR DELIVERY DATE!
      </div>

      {/* Photo gallery */}
      <section id="gallery" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Photo Gallery
            </h2>
            <p className="mt-4 text-muted-foreground">
              A look at past porch displays and deliveries.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {[
              { src: "/images/gallery-1.jpg", alt: "Modern home entrance with black steel-framed glass doors and pumpkin displays on either side of the steps" },
              { src: "/images/gallery-2.jpg", alt: "Southwestern-style home with a wooden pergola and pumpkin piles by the front door" },
              { src: "/images/gallery-3.jpg", alt: "Mid-century modern home with wood paneling and pumpkin displays lining the entry steps" },
              { src: "/images/gallery-4.jpg", alt: "Desert-style home entrance at dusk with hay bales and pumpkins framing the front door" },
              { src: "/images/gallery-5.png", alt: "Victorian-style home with a wraparound porch decorated with pumpkins and gourds" },
            ].map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-square overflow-hidden rounded-2xl"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured packages */}
      <section id="packages" className="border-t border-border px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Packages
            </h2>
            <p className="mt-4 text-muted-foreground">
              Pick the size that fits your space — every package includes
              delivery, styling, and setup.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={cn(
                  "flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_45px_-8px_var(--primary)]",
                  pkg.highlighted
                    ? "border-primary bg-gradient-to-b from-primary/10 via-card to-card"
                    : "border-border bg-card"
                )}
              >
                {pkg.highlighted && (
                  <span className="mb-3 inline-block w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{pkg.name}</h3>
                <p className="mt-1 text-2xl font-bold">{pkg.price}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {pkg.description}
                </p>
                <ul className="mt-5 flex flex-1 flex-col gap-2">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-6"
                  variant={pkg.highlighted ? "default" : "outline"}
                  render={<a href="#contact" />}
                >
                  Book This Package
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching */}
      <section className="border-t border-border bg-secondary/60 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Want to Start Your Own Porch Delivery Business?
            </h2>
            <p className="mt-4 text-muted-foreground">
              One-on-one coaching for anyone looking to launch a seasonal
              delivery business like this one.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {coachingOptions.map((option) => (
              <div
                key={option.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="text-lg font-semibold">{option.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {option.duration}
                </p>
                <p className="mt-3 text-2xl font-bold">{option.price}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {option.description}
                </p>
                <Button className="mt-6" variant="outline" render={<a href="#contact" />}>
                  Book Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
          <PhotoPlaceholder
            label="Add a personal photo of you here"
            className="aspect-square w-full md:order-2"
          />
          <div className="md:order-1">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              About Us
            </h2>
            <p className="mt-6 text-muted-foreground">
              I&apos;m so glad you&apos;re here! This business started with a
              simple idea: fall porches should feel magical, without anyone
              having to spend a weekend hauling hay bales and pumpkins
              themselves.
            </p>
            <p className="mt-4 text-muted-foreground">
              Every display is delivered, styled, and set up by hand — and
              picked up again when the season ends. Whether it&apos;s your
              first order or your fifth, I can&apos;t wait to help make your
              porch feel like fall.
            </p>
            <p className="mt-6 font-medium">— Ryan</p>
          </div>
        </div>
      </section>

      {/* Delivery zones */}
      <section className="border-t border-border bg-secondary/60 px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Delivery Zones
          </h2>
          <p className="mt-4 text-muted-foreground">
            Currently serving the following areas — check back as we grow.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {["[Your City] Zone 1", "[Your City] Zone 2", "[Your City] Zone 3"].map(
              (zone) => (
                <div
                  key={zone}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6"
                >
                  <MapPin className="h-6 w-6 text-primary" />
                  <span className="font-medium">{zone}</span>
                  <Button size="sm" variant="outline" render={<a href="#contact" />}>
                    Check Your Address
                  </Button>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <Truck className="mx-auto h-8 w-8 text-primary" />
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s Get Your Porch Ready
          </h2>
          <p className="mt-4 text-muted-foreground">
            Reach out to book a package or ask a question — I&apos;m happy to
            help.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              href={PHONE_HREF}
              className="group flex items-center gap-3 rounded-xl border border-border bg-card px-6 py-4 text-lg font-medium transition-all hover:border-primary/60 hover:shadow-[0_0_18px_2px_var(--primary)]"
            >
              <Phone className="h-5 w-5 text-primary" />
              {PHONE}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center gap-3 rounded-xl border border-border bg-card px-6 py-4 text-lg font-medium transition-all hover:border-primary/60 hover:shadow-[0_0_18px_2px_var(--primary)]"
            >
              <Mail className="h-5 w-5 text-primary" />
              {EMAIL}
            </a>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Booking now for Fall 2026
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/60 px-6 py-10 text-center text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
          <div className="flex items-center gap-4 text-sm font-medium">
            <a href="#" className="transition-colors hover:text-primary">
              Instagram
            </a>
            <span className="text-border">·</span>
            <a href="#" className="transition-colors hover:text-primary">
              Facebook
            </a>
          </div>
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
