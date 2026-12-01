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
  title: "GPS Cattle Tracking: Ear Tags vs Collars, LoRaWAN vs Satellite | PawSync",
  description:
    "How GPS cattle trackers work, how ear tags and collars compare on accuracy and battery life, and when LoRaWAN, cellular or satellite is the right network.",
  alternates: buildAlternates("en", "blog/gps-cattle-tracking"),
  openGraph: buildOpenGraph("en", "blog/gps-cattle-tracking", {
    url: "/blog/gps-cattle-tracking/og.jpg",
    alt: "Diagram: a GPS ear tag and a GPS collar on cattle send positions over LoRaWAN to a farm gateway, over cellular to a mobile tower, or directly to a satellite, all ending at a map dashboard with alerts",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/gps-cattle-tracking/og.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "en",
  route: "blog/gps-cattle-tracking",
  headline: "GPS Cattle Tracking: Ear Tags vs Collars, and LoRaWAN vs Cellular vs Satellite",
  description: metadata.description ?? "",
  image: "/blog/gps-cattle-tracking/og.jpg",
});

export default function BlogArticleGpsCattleTracking() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: "GPS Cattle Tracking" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering Notes</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          GPS Cattle Tracking: Ear Tags vs Collars, and LoRaWAN vs Cellular vs Satellite
        </h1>
        <ArticleDate route="blog/gps-cattle-tracking" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          A <Link href="/animal-tracking" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">GPS cattle tracking system</Link> answers a simple question — where are my cattle? — but the right answer depends on two choices made early: what the animal wears, and how the location gets back to you. This guide covers both, with the trade-offs ranchers and station managers actually run into.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            What a GPS cattle tracker actually does
          </h2>

          <p>
            Every tracker has two separate jobs. A <strong>GNSS receiver</strong> (GPS plus Galileo, GLONASS or BeiDou) works out the animal&apos;s position. A <strong>radio</strong> then sends that position somewhere useful. People often say &ldquo;GPS tracker&rdquo; as if GPS does both, but GPS only receives — the reporting link is a separate design decision, and it drives cost, coverage and battery life more than the receiver does.
          </p>

          <p>
            Around those two parts sit an accelerometer (to detect movement and save power when the animal is resting), a battery and often a small solar panel, and firmware that decides how often to take a fix and when to send it.
          </p>

          <figure>
            <Image
              src="/blog/gps-cattle-tracking/diagram.webp"
              alt="Diagram: a GPS ear tag and a GPS collar on cattle send positions over LoRaWAN to a farm gateway, over cellular to a mobile tower, or directly to a satellite, all ending at a map dashboard with alerts"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Two form factors, three ways home: the tracker works out where it is; a separate radio reports it.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ear tags vs collars
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            GPS ear tags
          </h3>

          <p>
            Ear tags are light, quick to apply through a crush or race, and familiar to producers who already use RFID ear tags. Their limits come from size: a small antenna, a small battery and a small solar cell. A 2025 peer-reviewed comparison of solar-powered GPS ear tags and GPS collars on cattle found the collars far more precise when stationary (about 2 m mean error against roughly 41 m for the tags), and the tags obtained a position far less often once fitted to animals. The same study noted that the ear tags were considerably cheaper — which is exactly the trade-off.
          </p>

          <p>
            Retention matters too. A tag that tears out in scrub is a lost device and a gap in the data. Australia&apos;s MLA-funded producer trials of smart GPS ear tags set a target of at least 85% retention over two years — a useful benchmark to ask any supplier about.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            GPS collars
          </h3>

          <p>
            Collars have room for a bigger antenna and battery, and they sit high on the neck with a clear view of the sky. That gives better accuracy, more frequent fixes and longer life per charge. The downsides are cost per head, fitting time, and the need to adjust collars on growing animals. Collars are common where precise position matters — for example in research, or in <Link href="/virtual-fencing" className="font-semibold text-[var(--ts-dark-green)] hover:underline">virtual fencing</Link>, where the boundary decision has to be made on the animal.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Which one?
          </h3>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Many animals, broad-acre country, &ldquo;which paddock are they in?&rdquo;</strong> — ear tags usually win on cost per head.</li>
            <li><strong>Fewer animals, precise positions, frequent updates, or behaviour data</strong> — collars.</li>
            <li><strong>Mixed herds</strong> — many operations tag a sample of leaders and problem animals rather than every head.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            LoRaWAN vs cellular vs satellite
          </h2>

          <p>
            The radio link decides where the tracker works and what it costs to run.
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>LoRaWAN</strong> — you install one or more gateways on high points, and trackers reach them over several kilometres in open country. No per-device subscription and very low energy per message, but coverage ends where your gateways stop. Our <Link href="/blog/lorawan-farm-network-planning" className="font-semibold text-[var(--ts-dark-green)] hover:underline">LoRaWAN farm network guide</Link> covers gateway placement.</li>
            <li><strong>Cellular (LTE-M / NB-IoT)</strong> — nothing to install, but only works where the mobile network reaches, and each device needs a data plan. Good for smaller properties with solid coverage.</li>
            <li><strong>Satellite IoT</strong> — works almost anywhere with a view of the sky, including remote stations with no coverage and no practical gateway site. Costs more per message and limits how much data you can send.</li>
          </ul>

          <p>
            On very large properties a common pattern is LoRaWAN around the homestead and main paddocks, and satellite for animals that range beyond it.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            How often should a tracker report?
          </h2>

          <p>
            The reporting interval is the biggest lever on battery life. A fix every 15 minutes might last weeks; a fix every few hours can last years. Smart firmware changes the interval with behaviour — reporting more often when an animal is moving fast or leaves a defined area, and less often when it is resting at night. Ask suppliers for battery life <em>at the interval you need</em>, not the best case.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Tracking doesn&apos;t replace official ID
          </h2>

          <p>
            GPS trackers sit alongside, not instead of, mandatory identification such as Australia&apos;s NLIS ear tags, the US animal disease traceability rules, or the UK&apos;s cattle passports and ear tags. The tracking system can store the official ID against each device, which makes the data far more useful at sale or audit time.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            A practical buying checklist
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Map where your cattle go and test coverage at those spots before choosing a network.</li>
            <li>Decide what you need: paddock-level location, exact position, or behaviour too.</li>
            <li>Fix a reporting interval, then compare battery life and solar performance at that interval.</li>
            <li>Ask for retention figures for ear tags and adjustment procedures for collars.</li>
            <li>Check where the data goes — app, farm software, or an API you can use.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Frequently asked questions
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            How accurate is a GPS cattle tracker?
          </h3>
          <p>
            Collars with a good sky view typically achieve a few metres. Small ear tags are usually less precise and take fixes less reliably once on the animal, because of their small antenna and power budget. For &ldquo;which paddock?&rdquo; that is fine; for exact positions, collars are the safer choice.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Do GPS cattle trackers need mobile coverage?
          </h3>
          <p>
            Only if they report over cellular. LoRaWAN trackers report to gateways you install, and satellite trackers report directly to orbiting satellites, so both work where phones don&apos;t.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            How long do cattle tracker batteries last?
          </h3>
          <p>
            From weeks to several years, depending on how often the tracker takes a fix, the radio it uses, and whether it has solar charging. The reporting interval is the main factor.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Can a tracker alert me if cattle get out?
          </h3>
          <p>
            Yes. A geofence drawn on the map triggers an alert when a tracker reports a position outside it. Alert quality depends on the reporting interval — a tracker that reports every few hours can only tell you about a breakout hours later.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Need a tracker built for your herd, your terrain or your product?{" "}
          <Link href="/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Get in touch</Link> — see also{" "}
          <ArticleServiceLink locale="en" href="/animal-tracking" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Animal Tracking</ArticleServiceLink> and <ArticleServiceLink locale="en" href="/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Livestock Monitoring Systems</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Planning a Cattle Tracking Project?"
        description="Tell us about your herd, your country and your coverage — we'll help you choose the tracker, network and reporting interval."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Animal Tracking"
        secondaryHref="/animal-tracking"
        secondaryLocale="en"
      />
    </>
  );
}
