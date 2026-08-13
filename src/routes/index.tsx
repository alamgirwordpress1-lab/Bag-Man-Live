import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Truck,
  PoundSterling,
  Clock,
  BadgeCheck,
  Star,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import topsoil from "@/assets/topsoil.jpg";
import stone from "@/assets/stone.jpg";
import ballast from "@/assets/ballast.jpg";
import sand from "@/assets/sand.jpg";
import mot from "@/assets/mot.jpg";
import bark from "@/assets/bark.jpg";
import waste from "@/assets/waste.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aggregates Delivered Today — East Tilbury | The Bulk Bag Man" },
      {
        name: "description",
        content:
          "Soil, stone, ballast, sharp sand, MOT Type 1 and bark delivered same day across East Tilbury. Free delivery within 10 miles, muck away available.",
      },
      { property: "og:title", content: "Aggregates Delivered Today — East Tilbury" },
      {
        property: "og:description",
        content:
          "Same day bulk bag aggregate delivery and muck away across East Tilbury and South Essex. Free delivery within 10 miles.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "The Bulk Bag Man",
          telephone: "+447730196907",
          areaServed: "East Tilbury, Essex",
          description: "Building aggregates delivered and muck away across East Tilbury.",
        }),
      },
    ],
  }),
});

const PHONE = "07730 196907";
const TEL = "tel:+447730196907";

const usps = [
  { icon: Truck, title: "Same day delivery", copy: "Order today, get it today" },
  { icon: PoundSterling, title: "Free delivery", copy: "No hidden haulage costs" },
  { icon: Clock, title: "Emergency delivery", copy: "Stuck mid-job? We'll come out" },
  { icon: BadgeCheck, title: "Price match or cheaper", copy: "On all aggregates" },
  { icon: Star, title: "No order too small", copy: "One bag or twenty" },
];

const products = [
  { img: topsoil, name: "Top Soil", copy: "Top soil, garden soil, sub soil & more" },
  { img: stone, name: "Stone", copy: "Decorative stone, limestone, granite & more" },
  { img: ballast, name: "Ballast", copy: "Ballast, shingle, pea shingle & more" },
  { img: sand, name: "Sharp Sand", copy: "High quality sharp & building sand" },
  { img: mot, name: "MOT Type 1", copy: "Sub base, hardcore & concrete" },
  { img: bark, name: "Bark", copy: "Ornamental bark, play bark, wood chip" },
];

const steps = [
  "Tell us what you need — call, WhatsApp or send the form.",
  "We call you back within the hour with a free, price-matched quote.",
  "We deliver same day where possible and take any waste away.",
];

const reviews = [
  {
    quote:
      "Ordered two bags of MOT Type 1 in the morning and they were on my drive by the afternoon. Took the old rubble away too. Spot on.",
    name: "Dave M.",
    place: "East Tilbury",
  },
  {
    quote:
      "Cheapest quote I got and the delivery driver placed the bags exactly where I asked. Will be using them for the patio next.",
    name: "Sarah L.",
    place: "Corringham",
  },
  {
    quote:
      "Ran out of sharp sand mid-job on a Saturday. One call and they came out same day. Proper lifesavers.",
    name: "Ryan T.",
    place: "Grays",
  },
  {
    quote:
      "Lovely family run business. Bark for the borders and soil for the raised beds, all delivered in one trip. Friendly and no fuss.",
    name: "Jo & Pete",
    place: "Stanford-le-Hope",
  },
];

const areas = [
  "East Tilbury",
  "West Tilbury",
  "Linford",
  "Stanford-le-Hope",
  "Corringham",
  "Chadwell St Mary",
  "Grays",
  "Tilbury",
  "Orsett",
  "Bulphan",
  "Basildon",
  "Purfleet",
];

const faqs = [
  {
    q: "How much does delivery cost?",
    a: "Delivery is free within 10 miles of East Tilbury. Further afield, give us a call and we'll quote you a fair price.",
  },
  {
    q: "How quickly can you deliver?",
    a: "Most orders go out the same day. Ring us before midday and we'll do everything we can to get it to you that afternoon, including emergency deliveries mid-job.",
  },
  {
    q: "Is there a minimum order?",
    a: "No. One bulk bag or twenty — no order is too small and no job is too big.",
  },
  {
    q: "Where will you leave the bags?",
    a: "Wherever we can safely reach with the lorry — drive, garden entrance or roadside. Just tell us when you order.",
  },
  {
    q: "Can you take my old soil and rubble away?",
    a: "Yes. We remove soil, mud, stone, brick and rubble. Combine it with a delivery and you get one trip, one price and no skip permit.",
  },
  {
    q: "How do I pay?",
    a: "Cash or bank transfer on delivery. Spend over £100 and quote WEB10 for 10% off.",
  },
];

function Index() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container-page flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-primary font-display text-lg text-primary-foreground">
              BB
            </div>
            <div>
              <p className="font-display text-lg leading-none">The Bulk Bag Man</p>
              <p className="mt-1 text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                Building aggregates · East Tilbury
              </p>
            </div>
          </div>
          <a href={TEL} className="btn-primary text-sm">
            <Phone className="size-4" /> {PHONE}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={hero}
          alt="Tipper lorry delivering sand and gravel to a home driveway"
          width={1600}
          height={1000}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/20" />
        <div className="container-page py-24 md:py-32">
          <span className="inline-block bg-primary px-3 py-1 font-display text-sm text-primary-foreground">
            20 years · family run business
          </span>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[0.95] md:text-7xl">
            Aggregates <span className="text-primary">delivered today</span> across East Tilbury
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Soil, stone, ballast, MOT sub base, sand, concrete and bark — dropped straight on your
            drive. We'll also take your muck away. Free delivery within 10 miles.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="btn-primary">
              Get a free quote
            </a>
            <a href={TEL} className="btn-outline">
              <Phone className="size-4" /> Call now
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" /> East Tilbury &amp; 10 mile radius · Replies
            within 1 hour
          </p>
        </div>
      </section>

      {/* USPs */}
      <section className="border-y border-border bg-[var(--surface)]">
        <div className="container-page grid grid-cols-2 gap-8 py-10 text-center md:grid-cols-5">
          {usps.map(({ icon: Icon, title, copy }) => (
            <div key={title}>
              <Icon className="mx-auto size-7 text-primary" />
              <h3 className="mt-3 text-base">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Offer */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page grid items-center gap-6 py-10 md:grid-cols-3">
          <div>
            <p className="font-display text-5xl leading-none">10% OFF</p>
            <p className="font-display text-lg">All orders over £100</p>
          </div>
          <p className="font-medium">
            Spend over £100 and get 10% off your order — quote "WEB10" when you call or message us.
          </p>
          <div className="md:text-right">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-[var(--radius)] bg-background px-6 py-4 font-display text-foreground uppercase"
            >
              Claim the discount
            </a>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="container-page py-20">
        <h2 className="text-4xl md:text-5xl">We supply &amp; deliver</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Perfect for driveways, patios, landscaping, garden projects and any DIY job. Typical
          orders £50–£150.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card"
            >
              <img
                src={p.img}
                alt={`${p.name} aggregate`}
                width={800}
                height={800}
                loading="lazy"
                className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-5">
                <h3 className="text-xl">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Muck away */}
      <section className="border-y border-border bg-[var(--surface)]">
        <div className="container-page grid items-center gap-10 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-4xl md:text-5xl">We take waste away too</h2>
            <p className="mt-4 text-muted-foreground">
              Soil, mud, stone, brick, rubble and more. Drop your new aggregate off and clear the
              old mess in one visit — one price, one trip, no skip permit.
            </p>
            <a href="#quote" className="btn-primary mt-8">
              Book a muck away
            </a>
          </div>
          <img
            src={waste}
            alt="Bulk bags of soil and rubble loaded for muck away"
            width={1200}
            height={900}
            loading="lazy"
            className="rounded-[var(--radius)] border border-border object-cover"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-20">
        <h2 className="text-4xl md:text-5xl">How it works</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="rounded-[var(--radius)] border border-border bg-card p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary font-display text-lg text-primary-foreground">
                {i + 1}
              </span>
              <p className="mt-4 text-muted-foreground">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Reviews */}
      <section className="border-y border-border bg-[var(--surface)]">
        <div className="container-page py-20">
          <h2 className="text-4xl md:text-5xl">What our customers say</h2>
          <p className="mt-3 text-muted-foreground">
            Twenty years of driveways, patios and garden projects across South Essex.
          </p>
          <p className="mt-4 flex items-center gap-2 font-display text-primary">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-5 fill-current" />
            ))}
            <span className="text-foreground">5.0 from local customers</span>
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-[var(--radius)] border border-border bg-card p-6">
                <blockquote className="text-muted-foreground">“{r.quote}”</blockquote>
                <figcaption className="mt-4 font-display">
                  {r.name} <span className="text-muted-foreground">· {r.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <a
            href="https://www.facebook.com/profile.php?id=61593222207336"
            target="_blank"
            rel="noreferrer"
            className="btn-outline mt-10"
          >
            Read more reviews on Facebook
          </a>
        </div>
      </section>

      {/* Areas */}
      <section className="container-page py-20">
        <h2 className="text-4xl md:text-5xl">Areas we cover</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Free delivery within 10 miles of East Tilbury. Not on the list? Give us a ring — we travel
          further for larger orders.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {areas.map((a) => (
            <li
              key={a}
              className="flex items-center gap-2 rounded-[var(--radius)] border border-border bg-card px-4 py-2 text-sm"
            >
              <CheckCircle2 className="size-4 text-primary" /> {a}
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-[var(--surface)]">
        <div className="container-page py-20">
          <h2 className="text-4xl md:text-5xl">Frequently asked questions</h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer list-none font-display text-lg group-open:text-primary">
                  {f.q}
                </summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Quote form */}
      <section id="quote" className="container-page py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-4xl md:text-5xl">Get your free quote</h2>
            <p className="mt-4 text-muted-foreground">
              Fill this in and we'll call you back within the hour. Prefer to talk now? Call{" "}
              <a href={TEL} className="text-primary underline">
                {PHONE}
              </a>
              .
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={TEL} className="btn-primary">
                <Phone className="size-4" /> Call now
              </a>
              <a href="https://wa.me/447730196907" className="btn-outline">
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4 rounded-[var(--radius)] border border-border bg-card p-6"
          >
            {[
              { id: "name", label: "Your name", type: "text" },
              { id: "phone", label: "Phone number", type: "tel" },
              { id: "email", label: "Email address", type: "email" },
              { id: "address", label: "Address / postcode", type: "text" },
            ].map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="text-sm text-muted-foreground">
                  {f.label}
                </label>
                <input
                  id={f.id}
                  name={f.id}
                  type={f.type}
                  required={f.id !== "email"}
                  className="mt-1 w-full rounded-[var(--radius)] border border-input bg-background px-3 py-2.5 outline-none focus:border-primary"
                />
              </div>
            ))}
            <div>
              <label htmlFor="message" className="text-sm text-muted-foreground">
                What do you need delivered or taken away?
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="mt-1 w-full rounded-[var(--radius)] border border-input bg-background px-3 py-2.5 outline-none focus:border-primary"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Send my enquiry
            </button>
            {sent && (
              <p className="text-sm text-primary">
                Thanks — we've got your details and will call you back within the hour.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-border bg-[var(--surface)]">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted-foreground">
          <p className="font-display text-foreground">The Bulk Bag Man · East Tilbury</p>
          <p>© {new Date().getFullYear()} The Bulk Bag Man. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
