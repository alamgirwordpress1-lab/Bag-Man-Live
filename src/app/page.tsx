import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllPosts,
  getHomePage,
  resolveAcfImage,
  getSiteSettings,
  getAllSupplies,
  getMenu,
} from "@/lib/wordpress";
import { QuoteForm } from "@/components/quote-form";
import type { StaticImageData } from "next/image";
import { SiteNav } from "@/components/site-nav";
import { MobileNav } from "@/components/mobile-rightnav";

import {
  Truck,
  PoundSterling,
  Clock,
  BadgeCheck,
  Star,
  MapPin,
  Phone,
  MessageCircle,
  Recycle,
  Quote,
  ChevronDown,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import logo from "@/assets/logo.png";
import topsoil from "@/assets/topsoil.jpg";
import stone from "@/assets/stone.jpg";
import ballast from "@/assets/ballast.jpg";
import sand from "@/assets/sand.jpg";
import mot from "@/assets/mot.jpg";
import bark from "@/assets/bark.jpg";

const PHONE = "07730 196907";
const TEL = "tel:+447730196907";
const WHATSAPP = "https://wa.me/447730196907";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61593222207336";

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

function Logo({
  className = "size-14",
  src = logo,
  alt = "The Bulk Bag Man logo",
}: {
  className?: string;
  src?: string | StaticImageData;
  alt?: string;
}) {
  return (
    <span
      className={`flex ${className} shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-border bg-secondary`}
    >
      <Image
        src={src}
        alt={alt}
        width={816}
        height={816}
        className="size-full object-contain p-1"
      />
    </span>
  );
}

async function Index() {
  const posts = await getAllPosts();
  const home = await getHomePage();
  const site = await getSiteSettings();
  const supplies = await getAllSupplies();
  const menu = await getMenu("primary");

  if (!home) {
    notFound();
  }

  const siteLogo = site?.logo || null;
  const content = {
    phone: site?.phone || PHONE,
    tel: `tel:${(site?.phone || PHONE).replace(/\s/g, "")}`,
    whatsapp: site?.whatsapp || WHATSAPP,
    facebook: site?.facebook || FACEBOOK,
    hours: site?.hours || "East Tilbury & 10 mile radius · Replies within 1 hour",
    footerNote: site?.footer_note || "Delivering across East Tilbury & 10 mile radius",
  };

  const heroImage = await resolveAcfImage(home.acf.hero_banner_image);
  // const featured = home._embedded?.["wp:featuredmedia"]?.[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Detauld Home Page content */}
      {/* <h1 dangerouslySetInnerHTML={{ __html: home.title.rendered }} /> */}

      {/* Featured image — না থাকলে local hero.jpg fallback */}
      {/* <Image
        src={featured ? featured.source_url : hero}
        alt={featured ? featured.alt_text : "Tipper lorry delivering aggregates"}
        width={1600}
        height={1000}
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      {home.content.rendered && (
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: home.content.rendered }}
        />
      )} */}

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container-page flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            {/* <Logo className="size-14" /> */}
            <Logo
              className="size-14"
              src={siteLogo ? siteLogo.url : logo}
              alt={siteLogo?.alt || "The Bulk Bag Man logo"}
            />

            <div>
              <p className="font-display text-xl leading-none">The Bulk Bag Man</p>
              <p className="mt-1.5 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                Building aggregates · East Tilbury
              </p>
            </div>
          </div>

          {/* <a href={TEL} className="btn-primary text-base">
            <Phone className="size-4" /> {PHONE}
          </a> */}

          {/* Header Nav */}
          <div className="flex items-center gap-6 lg:gap-[100px]">
            <SiteNav items={menu?.items ?? []} className="hidden items-center gap-6 md:flex" />

            <a href={content.tel} className="hidden btn-primary text-base md:inline-flex">
              <Phone className="size-4" /> {content.phone}
            </a>

            <MobileNav items={menu?.items ?? []} phone={content.phone} tel={content.tel} />
          </div>
        </div>
      </header>

      {/* Hero — content from WordPress ACF */}
      <section className="relative isolate overflow-hidden">
        <Image
          src={heroImage?.url ?? hero}
          alt={heroImage?.alt || "Tipper lorry delivering sand and gravel to a home driveway"}
          width={1600}
          height={1000}
          className="absolute inset-0 -z-10 size-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/10" />
        <div className="container-page py-28">
          <span className="inline-block bg-primary px-3 py-1.5 font-display text-sm text-primary-foreground">
            {home.acf.intro_heading}
          </span>
          <h1 className="mt-5 max-w-3xl text-6xl leading-[0.92] uppercase md:text-7xl">
            {home.acf.heading_top_text}
            <span className="text-primary block">{home.acf.heading_middle_mark_text}</span>
            {home.acf.heading_down_text}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{home.acf.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="btn-primary text-lg">
              {home.bbm?.hero_cta_text}
            </a>
            <a href={`tel:${home.bbm?.phone_number || PHONE}`} className="btn-outline text-lg">
              <Phone className="size-5" /> {home.bbm?.phone_number || PHONE}
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" /> {content.hours}
          </p>
        </div>
      </section>

      {/* USPs */}
      <section className="border-y border-border bg-[var(--surface)]">
        <div className="container-page grid grid-cols-2 gap-8 py-10 text-center md:grid-cols-5">
          {usps.map(({ icon: Icon, title, copy }) => (
            <div key={title}>
              <Icon className="mx-auto size-7 text-primary" />
              <h3 className="mt-3 font-display text-base">{title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Offer */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page grid items-center gap-6 py-10 md:grid-cols-[auto_1fr_auto]">
          <div>
            <p className="font-display text-5xl leading-none">10% OFF</p>
            <p className="font-display text-xl">All orders over £100</p>
          </div>
          <p className="max-w-md font-medium md:mx-8">
            Spend over £100 and get 10% off your order — quote "WEB10" when you call or message us.
          </p>
          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-[var(--radius)] bg-background px-7 py-4 font-display text-lg text-foreground"
          >
            Claim the discount
          </a>
        </div>
      </section>

      {/* Products */}
      <section id="supplies" className="container-page py-20">
        <h2 className="text-4xl uppercase md:text-5xl">We supply &amp; deliver</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Perfect for driveways, patios, landscaping, garden projects and any DIY job. Typical
          orders £50–£150.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* {products.map((p) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card"
            >
              <Image
                src={p.img}
                alt={`${p.name} aggregate`}
                width={800}
                height={800}
                loading="lazy"
                className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-5">
                <h3 className="font-display text-xl uppercase">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.copy}</p>
              </div>
            </article>
          ))} */}

          {supplies.map((s) => {
            const img = s._embedded?.["wp:featuredmedia"]?.[0];

            return (
              <article
                key={s.id}
                className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card"
              >
                {img && (
                  <Image
                    src={img.source_url}
                    alt={img.alt_text || s.title.rendered}
                    width={800}
                    height={800}
                    loading="lazy"
                    unoptimized
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="p-5">
                  <h3
                    className="font-display text-xl uppercase"
                    dangerouslySetInnerHTML={{ __html: s.title.rendered }}
                  />
                  <div
                    className="mt-1 text-sm text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: s.excerpt.rendered }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Muck away + how it works */}
      <section className="border-y border-border bg-[var(--surface)]">
        <div className="container-page grid gap-14 py-20 md:grid-cols-2">
          <div>
            <Recycle className="size-9 text-primary" />
            <h2 className="mt-5 text-4xl uppercase">We take waste away too</h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Soil, mud, stone, brick, rubble and more. Drop your new aggregate off and clear the
              old mess in one visit — one price, one trip, no skip permit.
            </p>
          </div>
          <div>
            <h2 className="text-3xl uppercase">How it works</h2>
            <ol className="mt-6 space-y-4">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius)] bg-primary font-display text-primary-foreground">
                    {i + 1}
                  </span>
                  <p className="text-muted-foreground">{s}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="testimonial" className="container-page py-20">
        <h2 className="text-4xl uppercase md:text-5xl">What our customers say</h2>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <p className="text-muted-foreground">
            Twenty years of driveways, patios and garden projects across South Essex.
          </p>
          <p className="flex items-center gap-1 font-display">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-5 fill-primary text-primary" />
            ))}
            <span className="ml-2">5.0 from local customers</span>
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="rounded-[var(--radius)] border border-border bg-card p-6"
            >
              <Quote className="size-6 fill-primary text-primary" />
              <blockquote className="mt-4 text-muted-foreground">“{r.quote}”</blockquote>
              <figcaption className="mt-4 font-display">
                {r.name} <span className="text-sm text-muted-foreground">· {r.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <a href={FACEBOOK} target="_blank" rel="noreferrer" className="btn-outline mt-10">
          Read more reviews on Facebook
        </a>
      </section>

      {/* Areas */}
      <section className="border-y border-border bg-[var(--surface)]">
        <div className="container-page py-20">
          <MapPin className="size-9 text-primary" />
          <h2 className="mt-5 text-4xl uppercase md:text-5xl">Areas we cover</h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Free delivery within 10 miles of East Tilbury. Not on the list? Give us a ring — we
            travel further for larger orders.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {areas.map((a) => (
              <li
                key={a}
                className="rounded-[var(--radius)] border border-border bg-card px-4 py-2 text-sm"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* Blog */}
        <div className="container-page py-20">
          <h2 className="text-4xl uppercase md:text-5xl">Our Blog &amp; Posts</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Perfect for driveways, patios, landscaping, garden projects and any DIY job. Typical
            orders £50–£150.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => {
              const featuredImage = p._embedded?.["wp:featuredmedia"]?.[0];

              return (
                <article
                  key={p.id}
                  className="group overflow-hidden rounded-[var(--radius)] border border-border bg-card"
                >
                  {featuredImage && (
                    <div className="relative aspect-video w-full overflow-hidden">
                      <Image
                        src={featuredImage.source_url}
                        alt={featuredImage.alt_text || p.title.rendered}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="p-5">
                    <Link href={`./posts/${p.slug}`}>
                      <h3
                        className="font-display text-xl uppercase"
                        dangerouslySetInnerHTML={{
                          __html: p.title.rendered,
                        }}
                      />
                    </Link>
                    <div
                      className="mt-1 text-sm text-muted-foreground"
                      dangerouslySetInnerHTML={{ __html: p.excerpt.rendered }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-page py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl uppercase md:text-5xl">Frequently asked questions</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-[var(--radius)] border border-border bg-card px-6 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg">
                  {f.q}
                  <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Quote form — client component */}
      <QuoteForm />

      {/* Footer */}
      <footer className="border-t border-border bg-[var(--surface)]">
        <div className="container-page flex flex-col items-center gap-4 py-14 text-center">
          <Logo
            className="size-20"
            src={siteLogo ? siteLogo.url : logo}
            alt={siteLogo?.alt || "The Bulk Bag Man logo"}
          />
          <p className="font-display text-2xl">The Bulk Bag Man · Building Aggregates</p>

          {/* <p className="text-sm text-muted-foreground">
            Delivering across East Tilbury &amp; 10 mile radius · 20 years family run · Friendly,
            reliable service
          </p> */}

          <p className="text-sm text-muted-foreground">{content.footerNote}</p>

          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <a href={content.tel} className="btn-primary">
              <Phone className="size-4" /> {content.phone}
            </a>
            <a href={content.whatsapp} className="btn-outline">
              <MessageCircle className="size-4" /> WhatsApp
            </a>

            <a
              href={content.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-[var(--radius)] border border-border px-6 py-3 font-display"
            >
              Find us on Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Index;
