import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/terrasense/Breadcrumb";
import ArticleDate from "@/components/terrasense/ArticleDate";
import Eyebrow from "@/components/terrasense/Eyebrow";
import CTABanner from "@/components/terrasense/CTABanner";
import ArticleServiceLink from "@/components/analytics/ArticleServiceLink";
import { buildAlternates, buildOpenGraph } from "@/i18n/config";
import { blogPostingJsonLd, serializeJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Soil Moisture Sensors for Smart Irrigation: Types & Placement | PawSync",
  description:
    "A practical guide to soil moisture sensors for smart irrigation: capacitance, TDR, tensiometers and granular matrix sensors, placement depth, and calibration.",
  alternates: buildAlternates("en", "blog/soil-moisture-sensors-smart-irrigation"),
  openGraph: buildOpenGraph("en", "blog/soil-moisture-sensors-smart-irrigation", {
    url: "/blog/soil-moisture-sensors-smart-irrigation/og.jpg",
    alt: "Diagram: soil moisture sensors at shallow, mid and deep root-zone depths report wirelessly to a gateway; the irrigation controller opens a valve when the root zone dries past a threshold",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/soil-moisture-sensors-smart-irrigation/og.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "en",
  route: "blog/soil-moisture-sensors-smart-irrigation",
  headline: "Soil Moisture Sensors for Smart Irrigation: Types, Placement and Accuracy",
  description: metadata.description ?? "",
  image: "/blog/soil-moisture-sensors-smart-irrigation/og.jpg",
});

export default function BlogArticleSoilMoistureSensors() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: "Soil Moisture Sensors" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering Notes</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Soil Moisture Sensors for Smart Irrigation: Types, Placement and Accuracy
        </h1>
        <ArticleDate route="blog/soil-moisture-sensors-smart-irrigation" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          A <Link href="/smart-irrigation" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">smart irrigation system</Link> is only as good as its information about the soil. Soil moisture sensors tell you when the root zone is drying out and how deep each irrigation actually went — so water is applied when the crop needs it, not by the calendar. This guide covers the main sensor types, where to put them, and the accuracy pitfalls to watch for.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Two families of sensor
          </h2>

          <p>
            Soil moisture sensors measure one of two things. <strong>Water content</strong> sensors estimate how much water is in the soil, usually as volumetric water content (VWC, %). <strong>Water potential</strong> (tension) sensors measure how tightly the soil holds water — closer to what a plant root actually feels. Both work for scheduling; they are read differently.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Capacitance and FDR sensors (water content)
          </h3>

          <p>
            The most common type in modern smart irrigation. An electric field around the probe changes with soil water. They are inexpensive, give continuous readings and suit wireless logging. The catches: readings are affected by temperature and salinity, and they need calibrating for each soil type to give accurate absolute values.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            TDR sensors (water content)
          </h3>

          <p>
            Time-domain reflectometry measures how fast a pulse travels along the probe. More accurate and less affected by salinity than basic capacitance probes, at a higher price — common in research and high-value crops.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Tensiometers (water potential)
          </h3>

          <p>
            A water-filled tube with a porous ceramic tip. Extension guidance describes tensiometers as the most responsive water-potential sensor and also the one needing the most maintenance: they must be refilled, and they stop working in very dry soil. Different tips suit sandy and clay soils.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Granular matrix sensors (water potential)
          </h3>

          <p>
            Gypsum blocks and granular matrix sensors (such as Watermark) estimate tension from electrical resistance. They are cheap and low-maintenance and work over a wider dry range than tensiometers, but respond more slowly.
          </p>

          <figure>
            <Image
              src="/blog/soil-moisture-sensors-smart-irrigation/diagram.webp"
              alt="Diagram: soil moisture sensors at shallow, mid and deep root-zone depths report wirelessly to a gateway; the irrigation controller opens a valve when the root zone dries past a threshold"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Sensors at several depths through the root zone, a wireless link, and a controller that irrigates when soil water falls past a set point.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Where to place sensors
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>In the active root zone</strong> — not on the surface. For many field crops this means sensors at two or three depths through the root zone.</li>
            <li><strong>A deep sensor below the roots</strong> — if it gets wet after irrigation, water is draining past the crop and being wasted.</li>
            <li><strong>In representative spots</strong> — typical soil, typical plants, in the wetted area of drip or micro-sprinklers.</li>
            <li><strong>One station per management zone</strong> — areas with different soil texture or crops need their own sensors.</li>
          </ul>

          <p>
            Good soil contact matters as much as location: air gaps around the probe give false dry readings.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Turning readings into irrigation decisions
          </h2>

          <p>
            Find your soil&apos;s <em>field capacity</em> — the reading 12 to 24 hours after heavy rain or irrigation, when free water has drained. Then set a refill point: the level at which you irrigate before the crop is stressed. Many growers irrigate when about half the available water has been used, adjusted for crop and growth stage. For tension sensors, field capacity is commonly taken as about 33 kPa (centibars), with refill points set from crop guidance.
          </p>

          <p>
            Watch the shape of the curve after each irrigation too: if the deep sensor never moves, the water didn&apos;t get down; if it spikes, you over-watered.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Wireless and automation
          </h2>

          <p>
            Field sensors are usually spread across many hectares with no power, so low-power wireless such as LoRaWAN or cellular is the norm, with a solar-charged logger at each station. A controller can then open valves automatically when a zone hits its refill point, or simply alert a grower who makes the call. A 2025 study cited one smart-irrigation trial that cut water use by about 20% by keeping soil moisture within a set band — results depend heavily on crop, soil and climate, but the principle is consistent.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Common mistakes
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Trusting factory calibration on unusual soils — check against a soil sample.</li>
            <li>A single sensor at one depth for the whole field.</li>
            <li>Placing probes outside the wetted area of drip lines.</li>
            <li>Ignoring salinity effects on capacitance readings.</li>
            <li>Collecting data but never setting refill points or alerts.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Frequently asked questions
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Which soil moisture sensor is best for irrigation?
          </h3>
          <p>
            Capacitance sensors are the usual choice for continuous wireless monitoring because they are affordable and low-maintenance. Tensiometers respond fastest in wet soils, granular matrix sensors suit drier conditions at low cost, and TDR offers the highest accuracy at a higher price.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            How deep should soil moisture sensors be placed?
          </h3>
          <p>
            Through the active root zone, typically at two or three depths, plus one below the roots to detect drainage. Exact depths depend on the crop and its rooting depth.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Do soil moisture sensors need calibration?
          </h3>
          <p>
            Water-content sensors are affected by soil type, temperature and salinity, so calibrating them to your soil improves accuracy. Even uncalibrated, they are useful for showing trends and when the soil is drying.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Can soil moisture sensors control irrigation automatically?
          </h3>
          <p>
            Yes. Connected to a controller, they can open valves when a zone reaches its refill point and stop when the target is met — or simply alert a person to decide.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Need soil sensors, loggers or irrigation controllers built for your farm or product?{" "}
          <Link href="/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Get in touch</Link> — see also{" "}
          <ArticleServiceLink locale="en" href="/smart-irrigation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Smart Irrigation</ArticleServiceLink> and <ArticleServiceLink locale="en" href="/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Environmental Monitoring</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Planning a Smart Irrigation Project?"
        description="Tell us about your crops, soils and water source — we'll help you choose sensors, connectivity and control logic."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Smart Irrigation"
        secondaryHref="/smart-irrigation"
        secondaryLocale="en"
      />
    </>
  );
}
