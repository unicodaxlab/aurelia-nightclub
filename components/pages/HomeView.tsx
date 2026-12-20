"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Navigation } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { AnimatedWordmark } from "../Logo";
import { Countdown } from "../Countdown";
import { Newsletter } from "../Newsletter";
import { InstagramIcon, TikTokIcon } from "../icons/Social";
import { ButtonLink } from "../ui/Button";
import { SampleBadge } from "../ui/DemoNotice";
import { Photo } from "../ui/Photo";
import { Reveal, SplitReveal } from "../ui/Reveal";
import { social } from "@/config/social";
import { venue } from "@/config/venue";
import { artists } from "@/data/artists";
import { events, isPast, lowestPrice } from "@/data/events";
import { gallery, socialGrid } from "@/data/gallery";
import { images } from "@/data/images";
import { vipPackages } from "@/data/vip-packages";
import { useToday } from "@/lib/hooks";
import { dateParts, formatGBP } from "@/lib/utils";

const MARQUEE = ["Members' nights", "Private tables", "Resident DJs", "Velvet Room", "Champagne service", "Until 5am"];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const ySide = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const today = useToday();
  const next = events.filter((e) => !isPast(e, today) && e.availability !== "sold-out").sort((a, b) => a.date.localeCompare(b.date))[0];

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-28 sm:pt-32" aria-label="Welcome">
      {/* Soft ambient photograph + emerald wash */}
      <div className="absolute inset-0 -z-20 opacity-30">
        <Photo src={images.heroCrowd} alt="" priority tint="deep" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/85 to-ink" />
      <div aria-hidden className="absolute left-1/2 top-40 -z-10 h-[38rem] w-[38rem] -translate-x-1/2 animate-beam rounded-full bg-gold/10 blur-[130px]" />

      {/* Inset gold frame */}
      <div aria-hidden className="pointer-events-none absolute inset-x-3 top-24 bottom-3 border border-gold/25 sm:inset-x-6" />

      <div className="container-lux relative flex flex-col items-center pb-16 text-center">
        <AnimatedWordmark className="text-champagne" />
        <p className="label mt-8 text-gold">Members&apos; nightclub · {venue.city} · Fri & Sat until 5am</p>

        <h1 className="display-xl mt-6 max-w-[14ch] text-balance uppercase">
          <SplitReveal text="Where the night" delay={0.6} />
          <span className="block font-normal normal-case italic text-gold">
            <SplitReveal text="comes alive." delay={0.9} />
          </span>
        </h1>

        <Reveal delay={1.1}>
          <p className="mx-auto mt-8 max-w-xl text-lg font-light leading-relaxed text-fog">{venue.shortDescription}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/vip#book" size="lg">
              Book a Table
            </ButtonLink>
            <ButtonLink href="/events" variant="outline" size="lg">
              Explore Events
            </ButtonLink>
          </div>
        </Reveal>

        {/* Triptych of arches */}
        <div className="mt-16 grid w-full max-w-5xl grid-cols-1 items-end gap-5 sm:grid-cols-[1fr_1.25fr_1fr]">
          <motion.div style={{ y: ySide }} className="relative hidden aspect-[3/4.4] overflow-hidden arch border border-gold/30 sm:block">
            <Photo src={images.champagnePour} alt="Champagne poured into a tower of glasses" sizes="30vw" />
          </motion.div>
          <motion.div style={{ y }} className="relative aspect-[3/4] overflow-hidden arch border border-gold/40 sm:aspect-[3/4.6]">
            <Photo src={images.djSilhouette} alt="A DJ's hand on illuminated decks" priority sizes="(min-width:640px) 38vw, 90vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
            {next && (
              <Link href={`/events/${next.slug}`} className="group absolute inset-x-4 bottom-4 flex flex-col items-center gap-3 border border-gold/30 bg-ink/70 p-4 backdrop-blur-md transition hover:border-gold sm:inset-x-6 sm:bottom-6">
                <p className="label text-gold">Next · {dateParts(next.date).weekday}</p>
                <p className="font-display text-3xl font-medium">{next.title}</p>
                <Countdown date={next.date} time={next.doors} compact />
              </Link>
            )}
          </motion.div>
          <motion.div style={{ y: ySide }} className="relative hidden aspect-[3/4.4] overflow-hidden arch border border-gold/30 sm:block">
            <Photo src={images.chesterfield} alt="A dark velvet lounge with leather sofas" sizes="30vw" />
          </motion.div>
        </div>

        <a href="#house" className="mt-12 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-mist transition hover:text-gold" aria-label="Scroll to the house introduction">
          <span className="relative h-10 w-px bg-gold/30">
            <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 animate-scroll-dot rounded-full bg-gold" />
          </span>
          Enter
        </a>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative overflow-hidden border-y border-gold/25 bg-forest/50 py-6" aria-hidden>
      <div className="flex w-max animate-marquee gap-12 motion-reduce:animate-none">
        {[...row, ...row].map((g, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-3xl italic text-champagne sm:text-4xl">
            {g}
            <svg viewBox="0 0 10 10" className="size-3 text-gold"><path d="M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z" fill="currentColor" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}

function HouseIntro() {
  return (
    <section id="house" className="container-lux py-24 sm:py-36" aria-labelledby="house-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="label text-gold">The House</p>
          <p className="mt-6 font-display text-8xl font-medium leading-none text-gold/80">I</p>
        </div>
        <div className="lg:col-span-8 lg:col-start-5">
          <h2 id="house-title" className="font-display text-[clamp(2rem,4.2vw,3.6rem)] font-normal leading-[1.12] text-white">
            <SplitReveal text="Behind an unmarked arched door sits the most beautiful room in the city —" />{" "}
            <span className="italic text-champagne"><SplitReveal text="and a dancefloor that refuses to behave." delay={0.3} /></span>
          </h2>
          <Reveal delay={0.2} className="mt-10 grid gap-8 border-t border-gold/25 pt-8 sm:grid-cols-3">
            {[
              ["Music", "Residents and guests across house, techno, Afro house and R&B."],
              ["Hospitality", "Table hosts, champagne service and a cloakroom that knows your name."],
              ["Discretion", "No phones-up crowds. Photography only where you're happy to be seen."],
            ].map(([t, d]) => (
              <div key={t}>
                <p className="font-display text-2xl italic text-gold">{t}</p>
                <p className="mt-2 text-sm font-light leading-relaxed text-mist">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Upcoming() {
  const today = useToday();
  const upcoming = events.filter((e) => !isPast(e, today)).sort((a, b) => a.date.localeCompare(b.date));
  const feature = upcoming.find((e) => e.featured) ?? upcoming[0];
  const list = upcoming.filter((e) => e !== feature).slice(0, 6);

  return (
    <section id="tonight" className="border-y border-line bg-night py-24 sm:py-32" aria-labelledby="calendar-title">
      <div className="container-lux">
        <div className="flex flex-col items-center text-center">
          <p className="label text-gold">Upcoming events</p>
          <h2 id="calendar-title" className="display-lg mt-5">
            <SplitReveal text="The Calendar" />
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <SampleBadge>Sample line-ups</SampleBadge>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {feature && (
            <Reveal className="lg:col-span-5">
              <Link href={`/events/${feature.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden arch border border-gold/40">
                  <Photo src={feature.image} alt={feature.imageAlt} sizes="(min-width:1024px) 40vw, 100vw" imgClassName="transition-transform duration-[1.8s] ease-lux group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-center">
                    <p className="label text-gold">Featured · {dateParts(feature.date).weekday} {Number(dateParts(feature.date).day)} {dateParts(feature.date).month}</p>
                    <p className="mt-3 font-display text-5xl font-medium sm:text-6xl">{feature.title}</p>
                    <p className="mt-2 font-display text-xl italic text-champagne">{feature.subtitle}</p>
                    {feature.countdown && <Countdown date={feature.date} time={feature.doors} compact className="mt-5 justify-center" />}
                  </div>
                </div>
              </Link>
            </Reveal>
          )}
          <Reveal delay={0.15} className="lg:col-span-7">
            <ol className="border-t border-gold/30">
              {list.map((e) => {
                const d = dateParts(e.date);
                return (
                  <li key={e.slug}>
                    <Link href={`/events/${e.slug}`} className="group grid grid-cols-[4rem_1fr_auto] items-center gap-5 border-b border-line py-6 transition hover:bg-gold/[0.04] sm:grid-cols-[5.5rem_1fr_auto_auto] sm:gap-8">
                      <span className="text-center leading-none">
                        <span className="block font-display text-5xl font-medium tabular-nums text-gold">{d.day}</span>
                        <span className="label mt-1 block text-mist">{d.month}</span>
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-display text-3xl font-medium transition group-hover:text-champagne sm:text-4xl">{e.title}</span>
                        <span className="mt-1 block truncate text-sm font-light text-mist">{e.subtitle}</span>
                      </span>
                      <span className="hidden text-right sm:block">
                        {e.availability === "sold-out" ? (
                          <span className="label text-garnet">Sold out</span>
                        ) : (
                          <span className="text-sm text-fog">from <span className="font-display text-2xl text-white">{formatGBP(lowestPrice(e))}</span></span>
                        )}
                      </span>
                      <ArrowUpRight className="size-5 text-gold transition duration-500 group-hover:rotate-45" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ol>
            <div className="mt-10 flex justify-center lg:justify-start">
              <ButtonLink href="/events" variant="outline">The full programme</ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FeaturedDJ() {
  const dj = artists[0];
  const today = useToday();
  const appearances = events.filter((e) => !isPast(e, today) && e.lineup.some((l) => l.artistSlug === dj.slug)).slice(0, 3);
  return (
    <section className="container-lux py-24 sm:py-36" aria-labelledby="featured-dj">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <Reveal><p className="label text-gold">Featured resident · Saturdays</p></Reveal>
          <h2 id="featured-dj" className="mt-6 font-display text-[clamp(4rem,11vw,9rem)] font-medium leading-[0.9] tracking-[-0.02em]">
            <SplitReveal text={dj.name} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg font-display text-3xl italic leading-snug text-champagne">“{dj.tagline}”</p>
            <p className="mt-6 max-w-xl font-light leading-relaxed text-mist">{dj.bio[0]}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {dj.genres.map((g) => (
                <span key={g} className="border border-gold/40 px-3 py-1.5 text-xs uppercase tracking-[0.2em]">{g}</span>
              ))}
              <SampleBadge>Fictional demo profile</SampleBadge>
            </div>
            {appearances.length > 0 && (
              <ul className="mt-10 border-t border-gold/30">
                {appearances.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/events/${e.slug}`} className="group flex items-center justify-between gap-4 border-b border-line py-4">
                      <span className="w-20 font-display text-lg tabular-nums text-gold">{dateParts(e.date).day} {dateParts(e.date).month}</span>
                      <span className="flex-1 font-display text-2xl transition group-hover:text-champagne">{e.title}</span>
                      <ArrowUpRight className="size-4 text-mist transition group-hover:rotate-45 group-hover:text-gold" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <ButtonLink href="/djs" variant="outline" className="mt-10">Meet the residents</ButtonLink>
          </Reveal>
        </div>
        <Reveal className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <div className="relative mx-auto max-w-md p-3">
            <div aria-hidden className="absolute inset-0 arch border border-gold/40" />
            <div className="relative aspect-[3/4.3] overflow-hidden arch">
              <Photo src={dj.image} alt={`${dj.name} at the decks (stock photo)`} sizes="(min-width:1024px) 35vw, 90vw" tint="deep" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const ROOMS = [
  { name: "The Main Room", copy: "Sound, light and a floor that fills by midnight.", image: images.stageLights },
  { name: "The Velvet Room", copy: "Low light, banquettes, house & R&B.", image: images.discoBallRed },
  { name: "The Mezzanine", copy: "Tables above the floor. The best view in the city.", image: images.champagneGlasses },
  { name: "The Vault", copy: "A private room with its own bar and sound.", image: images.chesterfield },
];

function Experience() {
  return (
    <section className="border-t border-line bg-night py-24 sm:py-32" aria-labelledby="experience-title">
      <div className="container-lux">
        <div className="flex flex-col items-center text-center">
          <p className="label text-gold">Four rooms</p>
          <h2 id="experience-title" className="display-lg mt-5">
            <SplitReveal text="One house," />{" "}
            <span className="italic text-champagne"><SplitReveal text="many moods." delay={0.2} /></span>
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {ROOMS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1} className={i % 2 ? "lg:mt-16" : ""}>
              <Link href="/about" className="group block">
                <div className="relative aspect-[3/4.6] overflow-hidden arch border border-gold/30">
                  <Photo src={r.image} alt={`${r.name} at AURELIA (stock photo)`} sizes="(min-width:1024px) 22vw, 45vw" imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent" />
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-display text-lg text-gold">{["I", "II", "III", "IV"][i]}</span>
                </div>
                <h3 className="mt-5 text-center font-display text-2xl font-medium sm:text-3xl">{r.name}</h3>
                <p className="mt-1 text-center text-sm font-light text-mist">{r.copy}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function VipPreview() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="vip-title">
      <div className="absolute inset-0 -z-10">
        <Photo src={images.champagnePour} alt="Champagne poured over a tower of glasses" tint="deep" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
      </div>
      <div className="container-lux grid gap-12 py-24 sm:py-36 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal><p className="label text-champagne">VIP & table bookings</p></Reveal>
          <h2 id="vip-title" className="display-lg mt-4">
            <SplitReveal text="Your table is" />{" "}
            <span className="font-serif font-normal italic text-champagne"><SplitReveal text="waiting." delay={0.2} /></span>
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-fog">
              Bottle service, a dedicated host, fast-track entry and the best seats in the house. For birthdays,
              celebrations and corporate nights in {venue.city}.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/vip#book" size="lg">Enquire now</ButtonLink>
              <ButtonLink href="/vip" variant="outline" size="lg">View packages</ButtonLink>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.3} className="lg:col-span-5 lg:col-start-8">
          <ul className="glass divide-y divide-line rounded-none">
            {vipPackages.map((p) => (
              <li key={p.id}>
                <Link href="/vip#packages" className="group flex items-center justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="font-serif text-sm italic text-champagne">{p.tier}</p>
                    <p className="font-display text-xl font-medium">{p.name}</p>
                    <p className="text-sm text-mist">{p.capacity}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-widest text-mist">Min. spend</p>
                    <p className="font-display text-2xl font-medium tabular-nums">{formatGBP(p.minSpend)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-xs text-mist">Sample minimum spends — confirm with the venue.</p>
        </Reveal>
      </div>
    </section>
  );
}

function GalleryStrip() {
  const strip = gallery.slice(0, 8);
  return (
    <section className="py-24 sm:py-32" aria-labelledby="gallery-title">
      <div className="container-lux flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="gallery-title" className="display-lg">
          <SplitReveal text="Last weekend," />
          <span className="block font-serif font-normal italic text-champagne"><SplitReveal text="in pictures." delay={0.15} /></span>
        </h2>
        <ButtonLink href="/gallery" variant="outline">Open the gallery</ButtonLink>
      </div>
      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1.25rem,calc((100vw-88rem)/2+3rem))] pb-4">
        {strip.map((g, i) => (
          <Link
            key={g.id}
            href="/gallery"
            className={`group relative shrink-0 snap-start overflow-hidden rounded-none ${i % 3 === 0 ? "w-[78vw] sm:w-[28rem]" : "w-[62vw] sm:w-[20rem]"} aspect-[3/4]`}
          >
            <Photo src={g.src} alt={g.alt} sizes="(min-width:640px) 28rem, 78vw" imgClassName="transition-transform duration-[1.4s] ease-lux group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
            <p className="absolute bottom-4 left-4 font-serif text-lg italic">{g.caption}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function SocialSection() {
  return (
    <section className="container-lux pb-24 sm:pb-32" aria-labelledby="social-title">
      <div className="overflow-hidden rounded-none border border-line bg-gradient-to-br from-forest via-dusk to-ink">
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-5">
            <p className="label text-champagne">Follow the night</p>
            <h2 id="social-title" className="display-md mt-4">See it before you hear it.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-mist">
              Line-up drops, presale codes and the 4am moments — first on Instagram and TikTok.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink href={social.instagram.url} external variant="light">
                <InstagramIcon className="size-5" /> {social.instagram.handle}
              </ButtonLink>
              <ButtonLink href={social.tiktok.url} external variant="outline">
                <TikTokIcon className="size-5" /> {social.tiktok.handle}
              </ButtonLink>
            </div>
            <p className="mt-6 text-xs text-mist">Static, editable gallery — not a live feed.</p>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:col-span-7">
            {socialGrid.map((s, i) => (
              <a
                key={s.src}
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-none sm:rounded-none"
                aria-label={`View on Instagram: ${s.alt}`}
              >
                <Photo src={s.src} alt={s.alt} sizes="(min-width:1024px) 18vw, 32vw" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-gold/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {i % 2 ? <TikTokIcon className="size-7" /> : <InstagramIcon className="size-7" />}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function VisitSection() {
  return (
    <section className="border-t border-line bg-night" aria-labelledby="visit-title">
      <div className="container-lux grid gap-14 py-24 sm:py-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="label text-champagne">Newsletter</p>
          <h2 className="display-md mt-4 max-w-lg">Get on the list before the list exists.</h2>
          <p className="mt-4 max-w-md leading-relaxed text-mist">
            Presale access, secret line-ups and birthday perks. One email a week, tops.
          </p>
          <Newsletter className="mt-8 max-w-lg" />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 id="visit-title" className="label text-champagne">Find us</h2>
          <address className="mt-4 font-display text-3xl font-medium not-italic leading-tight tracking-tight">
            {venue.address.line1}
            <br />
            {venue.address.line2}, {venue.address.city}
            <br />
            <span className="text-mist">{venue.address.postcode}</span>
          </address>
          <ul className="mt-8 divide-y divide-line border-y border-line text-sm">
            {venue.openingHours.map((d) => (
              <li key={d.day} className="flex justify-between gap-4 py-2.5">
                <span className="text-mist">{d.day}</span>
                <span className={d.hours === "Closed" ? "text-mist/60" : "tabular-nums"}>{d.hours}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={venue.directionsUrl} external>
              <Navigation className="size-4" aria-hidden /> Directions
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              <MapPin className="size-4" aria-hidden /> Transport & parking
            </ButtonLink>
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs text-mist">
            <Clock className="size-3.5" aria-hidden /> Sample address and hours — edit in config/venue.ts
          </p>
        </div>
      </div>
    </section>
  );
}

export function HomeView() {
  return (
    <>
      <Hero />
      <Marquee />
      <HouseIntro />
      <Upcoming />
      <FeaturedDJ />
      <Experience />
      <VipPreview />
      <GalleryStrip />
      <SocialSection />
      <VisitSection />
    </>
  );
}

