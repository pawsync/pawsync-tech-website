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
  title: "Cattle Health Monitoring Sensors: Heat, Calving & Illness | PawSync",
  description:
    "How cattle health monitoring sensors use activity, rumination and lying behaviour to flag heat, calving and early illness, and how to judge alert accuracy.",
  alternates: buildAlternates("en", "blog/cattle-health-monitoring-sensors"),
  openGraph: buildOpenGraph("en", "blog/cattle-health-monitoring-sensors", {
    url: "/blog/cattle-health-monitoring-sensors/og.jpg",
    alt: "Diagram: a collar or ear-tag sensor measures activity, rumination and lying time; firmware compares each cow to her own baseline and sends heat, calving and health alerts to a dashboard",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/cattle-health-monitoring-sensors/og.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "en",
  route: "blog/cattle-health-monitoring-sensors",
  headline: "Cattle Health Monitoring: How Sensors Detect Heat, Calving and Illness Early",
  description: metadata.description ?? "",
  image: "/blog/cattle-health-monitoring-sensors/og.jpg",
});

export default function BlogArticleCattleHealthMonitoring() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: "Cattle Health Monitoring" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering Notes</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Cattle Health Monitoring: How Sensors Detect Heat, Calving and Illness Early
        </h1>
        <ArticleDate route="blog/cattle-health-monitoring-sensors" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          A <Link href="/animal-health-monitoring" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">livestock health monitoring system</Link> doesn&apos;t diagnose disease. What it does well is notice when an animal&apos;s behaviour changes — and behaviour often changes before a stockperson can see anything wrong. This guide explains what the sensors measure, which events they can detect, and how to tell a useful system from a noisy one.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            What the sensors measure
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Activity
          </h3>

          <p>
            A three-axis accelerometer on a collar, ear tag or leg band counts movement. The classic use is heat (oestrus) detection: cows in heat move noticeably more. Research on activity-based heat detection goes back decades, to pedometers in the 1970s, and today it is the most mature application in the field.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Rumination
          </h3>

          <p>
            Collar and ear-tag sensors can estimate rumination time from jaw and head movements, or from sound on some collars. A healthy cow ruminates for many hours a day, and a sharp drop is one of the earliest signs that something is wrong. University extension research has linked reduced rumination around calving with conditions such as metritis, and rumination changes are also associated with ketosis and displaced abomasum in transition cows.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Lying time and posture
          </h3>

          <p>
            Leg-mounted sensors measure lying and standing bouts directly. Changes in lying behaviour are associated with lameness, heat stress and approaching calving.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Temperature
          </h3>

          <p>
            Some systems estimate temperature from an ear-tag or a rumen bolus. Readings are affected by drinking and ambient conditions, so temperature works best combined with behaviour rather than on its own.
          </p>

          <figure>
            <Image
              src="/blog/cattle-health-monitoring-sensors/diagram.webp"
              alt="Diagram: a collar or ear-tag sensor measures activity, rumination and lying time; firmware compares each cow to her own baseline and sends heat, calving and health alerts to a dashboard"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Sensors record behaviour; the value comes from comparing each animal with her own normal.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Which events can be detected?
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Heat (oestrus)</strong> — rising activity combined with falling rumination. This is the best-proven use and the one most systems are bought for.</li>
            <li><strong>Calving</strong> — a systematic review of calving-detection research identified changes in rumination duration and lying bouts as among the more reliable sensor-detectable signs, and found that combining several indicators gives better results than any single one.</li>
            <li><strong>Early illness</strong> — falling rumination and activity compared with the cow&apos;s own normal, often a day or more before visible signs.</li>
            <li><strong>Heat stress</strong> — group-level changes in rumination and activity on hot days, especially when paired with barn or <Link href="/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">environmental sensors</Link>.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Why baselines matter more than thresholds
          </h2>

          <p>
            Cows differ. One cow&apos;s normal rumination may be another cow&apos;s warning sign. Good systems learn each animal&apos;s own pattern over several days and alert on <em>deviations</em> from it, rather than on a fixed number for the whole herd. Extension specialists also advise adjusting alert thresholds to the herd: a housed herd that walks a short distance to the parlour behaves differently from one on pasture.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            How to judge alert accuracy
          </h2>

          <p>
            Every alerting system makes two kinds of mistakes: missed events (false negatives) and alerts that turn out to be nothing (false positives). Ask suppliers for both figures, measured against a reference such as vet diagnosis or confirmed calving — and ask whether the validation was independent. Too many false alerts and people stop checking them; too few and real cases are missed.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Dairy vs beef
          </h2>

          <p>
            Most validated systems were developed for dairy cows, where animals are housed or pass through a parlour twice a day and data can be collected at short range. On extensive beef operations the sensor must also send data across open country, which pushes designs towards ear tags and low-power networks such as LoRaWAN or satellite, and towards fewer, more meaningful messages. Our <Link href="/blog/livestock-monitoring-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">livestock sensors guide</Link> covers the connectivity side.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Getting started
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Pick one problem to solve first — usually heat detection or calving.</li>
            <li>Decide where the data will be read: in the parlour, at the shed, or across pasture.</li>
            <li>Ask for independent validation figures for that specific use.</li>
            <li>Agree with your vet how alerts will be acted on.</li>
            <li>Review false alerts after the first months and tune thresholds.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Frequently asked questions
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Can sensors replace a vet?
          </h3>
          <p>
            No. Sensors flag animals whose behaviour has changed so that a person — and where needed a vet — can check them sooner. The diagnosis and treatment decision stay with people.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            How early can a health monitoring system detect illness?
          </h3>
          <p>
            It depends on the condition and the system, but drops in rumination and activity often appear before clinical signs are visible to a stockperson.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Do health monitoring collars work for beef cattle on pasture?
          </h3>
          <p>
            Yes, but the data must travel further. Beef systems usually rely on ear tags or collars that report over LoRaWAN, cellular or satellite, and send summarised data rather than raw readings to save battery.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            What is rumination monitoring?
          </h3>
          <p>
            An estimate of how long each cow spends chewing the cud each day, from a collar or ear-tag sensor. Because healthy cows ruminate for many hours daily, a sudden drop is an early warning of illness, calving or stress.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Building health-monitoring hardware for cattle or another species?{" "}
          <Link href="/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Get in touch</Link> — see also{" "}
          <ArticleServiceLink locale="en" href="/animal-health-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Animal Health Monitoring</ArticleServiceLink> and <ArticleServiceLink locale="en" href="/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Livestock Monitoring Systems</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Planning a Health Monitoring Project?"
        description="Tell us which animals and which problems you want to catch early — we'll help you choose sensors, data paths and alert logic."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Animal Health Monitoring"
        secondaryHref="/animal-health-monitoring"
        secondaryLocale="en"
      />
    </>
  );
}
