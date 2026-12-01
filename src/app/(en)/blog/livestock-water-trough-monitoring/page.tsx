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
  title: "Remote Water Trough & Tank Monitoring for Livestock | PawSync",
  description:
    "How remote water trough and tank monitoring works: ultrasonic, pressure and float sensors, LoRaWAN or satellite links, and alerts that catch leaks early.",
  alternates: buildAlternates("en", "blog/livestock-water-trough-monitoring"),
  openGraph: buildOpenGraph("en", "blog/livestock-water-trough-monitoring", {
    url: "/blog/livestock-water-trough-monitoring/og.jpg",
    alt: "Diagram: level sensors on a tank and a trough, plus a flow meter on the pipe, report over LoRaWAN, cellular or satellite to an app that sends low-level, fast-drop and no-refill alerts",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/livestock-water-trough-monitoring/og.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "en",
  route: "blog/livestock-water-trough-monitoring",
  headline: "Remote Water Trough Monitoring for Livestock: Sensors, Connectivity and Alerts",
  description: metadata.description ?? "",
  image: "/blog/livestock-water-trough-monitoring/og.jpg",
});

export default function BlogArticleWaterTroughMonitoring() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: "Water Trough Monitoring" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering Notes</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Remote Water Trough Monitoring for Livestock: Sensors, Connectivity and Alerts
        </h1>
        <ArticleDate route="blog/livestock-water-trough-monitoring" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Checking water is the most common reason for a daily run around a farm or station — and a trough that stops refilling can become an animal-welfare emergency within a day in hot weather. <strong>Remote water monitoring</strong> replaces those checks with a sensor and an alert. It is often the best first step in <Link href="/livestock-technology" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">livestock monitoring</Link> because the hardware sits still, is easy to power and pays back quickly.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            What to measure
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Tank level</strong> — how much water is stored, and how fast it is falling.</li>
            <li><strong>Trough level</strong> — whether animals actually have water where they drink. A full tank with a stuck float valve still means a dry trough.</li>
            <li><strong>Flow or pump status</strong> — whether water is moving through the pipe, and whether the pump or windmill is running.</li>
            <li><strong>Rainfall</strong> (optional) — context for refilling and usage.</li>
          </ul>

          <figure>
            <Image
              src="/blog/livestock-water-trough-monitoring/diagram.webp"
              alt="Diagram: level sensors on a tank and a trough, plus a flow meter on the pipe, report over LoRaWAN, cellular or satellite to an app that sends low-level, fast-drop and no-refill alerts"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Measure the level, watch the trend, alert on what needs a person: low water, a fast drop, or a trough that isn&apos;t refilling.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Sensor types
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Ultrasonic
          </h3>

          <p>
            Mounted above the water and measuring the distance to the surface, so nothing touches the water. Ultrasonic sensors suit open tanks and troughs well, but foam, debris, condensation and animals interfering with the housing can cause bad readings, and the mount has to survive cattle rubbing on it.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Submersible pressure
          </h3>

          <p>
            A sealed sensor at the bottom of the tank measures water depth from pressure. Accurate and unaffected by surface conditions, but it needs a cable into the tank and protection from frost, and it must be vented or compensated for air pressure.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Float switches
          </h3>

          <p>
            Cheap and very reliable for one job: telling you the level has dropped below a point. A good choice for a simple &ldquo;trough low&rdquo; alarm.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Flow meters and pump sensors
          </h3>

          <p>
            A pulse-output flow meter on the supply line shows whether the trough is refilling. Current sensing on a pump, or a vibration sensor on a windmill, shows whether the source is working at all.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Connectivity: getting the reading home
          </h2>

          <p>
            Water points are often the most remote assets on a property. Three options cover almost every case:
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>LoRaWAN</strong> — farm-owned gateways cover several kilometres in open terrain; ideal when many water points sit within range. See our <Link href="/blog/lorawan-farm-network-planning" className="font-semibold text-[var(--ts-dark-green)] hover:underline">LoRaWAN farm planning guide</Link>.</li>
            <li><strong>Cellular</strong> — quickest to install where coverage is solid.</li>
            <li><strong>Satellite</strong> — for remote bores and troughs beyond any gateway or mobile coverage. Australian MLA trials found satellite-connected tank and trough monitoring to be reliable and commercially viable for remote locations.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Alerts that matter
          </h2>

          <p>
            A water level on a dashboard is only useful if someone looks at it. The value is in a few well-designed alerts:
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Low level</strong> — below a threshold set for that trough or tank.</li>
            <li><strong>Fast drop</strong> — the level is falling faster than normal usage, which usually means a leak, a burst pipe or a trough knocked over.</li>
            <li><strong>No refill</strong> — the trough has not recovered after animals drank, pointing to a float valve, blocked line or pump failure.</li>
            <li><strong>Sensor silent</strong> — the device hasn&apos;t reported, so the problem might be the monitoring itself.</li>
          </ul>

          <p>
            Requiring a condition to last for a few readings before alerting, and sending one alert plus a reminder instead of a stream, keeps alerts trustworthy.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Power and durability
          </h2>

          <p>
            Most water sensors report every 15 to 60 minutes, which lets them run for years on a lithium cell or indefinitely with a small solar panel. Design the enclosure for the real environment: UV, heat, frost, hosing down, and livestock that rub, lick and chew. Mount cables and housings out of reach where possible.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Where to start
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>List every water point and how often it is checked today.</li>
            <li>Start with the remote points that take the longest drive or carry the most risk.</li>
            <li>Test coverage at each point before choosing LoRaWAN, cellular or satellite.</li>
            <li>Set low, fast-drop and no-refill alerts per site, and decide who receives them.</li>
            <li>Add flow or pump sensing where refilling failures are common.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Frequently asked questions
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            How does remote water trough monitoring work?
          </h3>
          <p>
            A level sensor in or above the trough or tank measures water level at set intervals and sends it over a low-power network to an app. The app tracks the trend and alerts you when water is low, dropping too fast, or not refilling.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Which sensor is best for a livestock water tank?
          </h3>
          <p>
            Submersible pressure sensors are accurate and unaffected by surface foam; ultrasonic sensors avoid contact with the water. For a simple low-level alarm, a float switch is cheap and reliable.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Can water monitoring work without mobile coverage?
          </h3>
          <p>
            Yes. LoRaWAN sensors report to a gateway you install, and satellite-connected sensors report directly to orbit, so neither needs a mobile signal at the water point.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            How often should a trough sensor report?
          </h3>
          <p>
            Every 15 to 60 minutes is typical. That is frequent enough to catch a leak or failed refill the same day while keeping battery life measured in years.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Need water-level sensors or gateways built for your country and your stock?{" "}
          <Link href="/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Get in touch</Link> — see also{" "}
          <ArticleServiceLink locale="en" href="/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Livestock Monitoring Systems</ArticleServiceLink> and <ArticleServiceLink locale="en" href="/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Environmental Monitoring</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Planning a Water Monitoring Project?"
        description="Tell us how many water points you have and where — we'll help you choose sensors, connectivity and alerts."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Livestock Technology"
        secondaryHref="/livestock-technology"
        secondaryLocale="en"
      />
    </>
  );
}
