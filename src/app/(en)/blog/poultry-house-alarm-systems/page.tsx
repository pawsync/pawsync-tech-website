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
  title: "Poultry House Alarm Systems & Remote Monitoring Guide | PawSync",
  description:
    "What a poultry house alarm and remote monitoring system should watch — temperature, power, ventilation, water — and how to make alerts reach the right person fast.",
  alternates: buildAlternates("en", "blog/poultry-house-alarm-systems"),
  openGraph: buildOpenGraph("en", "blog/poultry-house-alarm-systems", {
    url: "/blog/poultry-house-alarm-systems/og.jpg",
    alt: "Diagram: wireless sensors for temperature, humidity, power, ventilation, water and ammonia in a poultry house feed an alarm unit with battery backup, which calls, texts and sends app alerts to a call list",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/poultry-house-alarm-systems/og.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "en",
  route: "blog/poultry-house-alarm-systems",
  headline: "Poultry House Alarm Systems: What to Monitor and How Remote Alerts Work",
  description: metadata.description ?? "",
  image: "/blog/poultry-house-alarm-systems/og.jpg",
});

export default function BlogArticlePoultryHouseAlarms() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: "Poultry House Alarm Systems" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering Notes</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Poultry House Alarm Systems: What to Monitor and How Remote Alerts Work
        </h1>
        <ArticleDate route="blog/poultry-house-alarm-systems" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          In a stocked poultry house, a ventilation or power failure can turn dangerous in minutes. That is why an alarm system is a standard part of any <Link href="/poultry-farming" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">poultry monitoring system</Link> — and why modern wireless sensors and remote alerts are replacing a siren that only someone on site can hear. This guide covers what to monitor, how alerts should be delivered, and what to check before you trust a system.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Why poultry houses need alarms
          </h2>

          <p>
            Broiler and layer houses rely on fans, heaters, cooling pads and lights running continuously. When a fan bank or the power supply fails, temperature can move quickly at high stocking density. Climate controllers manage the house; an independent alarm system exists to tell a person when the controller, the power or the equipment has failed.
          </p>

          <figure>
            <Image
              src="/blog/poultry-house-alarm-systems/diagram.webp"
              alt="Diagram: wireless sensors for temperature, humidity, power, ventilation, water and ammonia in a poultry house feed an alarm unit with battery backup, which calls, texts and sends app alerts to a call list"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Sensors in the house, an alarm unit with its own battery, and a call list that keeps going until someone answers.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            What to monitor
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>High and low temperature</strong> — ideally at several points and at bird height, compared against the target for the flock&apos;s age.</li>
            <li><strong>Power and phase failure</strong> — the first alarm in a blackout, and the trigger for generators and emergency ventilation.</li>
            <li><strong>Ventilation</strong> — fan run status or static pressure, to catch a failed fan even when temperature hasn&apos;t moved yet.</li>
            <li><strong>Humidity</strong> — high humidity affects litter quality and heat stress.</li>
            <li><strong>Water flow</strong> — a sudden drop can mean a blocked line; a spike can mean a leak.</li>
            <li><strong>Ammonia and CO₂</strong> — slower-moving, but important for welfare and ventilation decisions. Our <Link href="/blog/poultry-house-air-quality-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">guide to poultry house air-quality sensors</Link> covers sensor choice and placement.</li>
            <li><strong>Fire, smoke and intrusion</strong> — often on the same alarm unit.</li>
            <li><strong>Feed system faults</strong> — motor overloads or empty bins.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            How alerts reach people
          </h2>

          <p>
            An alarm is only as good as its delivery. Established systems call, text or push to a list of people in turn and keep escalating until someone acknowledges. Look for:
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Several channels</strong> — voice call, SMS and app notification, because one network may be down.</li>
            <li><strong>A call list with escalation</strong> — if the first person doesn&apos;t acknowledge, the next one is called.</li>
            <li><strong>Acknowledgement</strong> — so everyone knows the alarm is being handled.</li>
            <li><strong>A clear message</strong> — which house, which sensor, what value.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Built to keep working when the power doesn&apos;t
          </h2>

          <p>
            The alarm must outlive the failure it reports. That means battery backup on the alarm unit itself, a communication path that doesn&apos;t depend on the farm&apos;s internet, monitoring of the backup battery, and inputs that report a cut wire instead of failing silently. Leading commercial systems also keep a tamper-proof alarm log and can switch emergency fans or curtain drops directly through relay outputs.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Wired vs wireless sensors
          </h2>

          <p>
            Traditional alarm units use wired inputs, which are robust but costly to run across long houses and multiple sites. <strong>Wireless poultry sensors</strong> make it practical to place many temperature and humidity sensors at bird height and add sensors to older houses without new cabling. The trade-offs are battery maintenance and the need for reliable radio coverage inside metal-clad buildings — both solvable with good design, but worth asking about.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Test it, regularly
          </h2>

          <p>
            Many alarm failures are discovered during a real emergency: a call list with an old number, a disconnected sensor, a muted siren. Schedule automatic test alarms, review the call list each flock, and record what happened at every alarm.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Checklist before you trust a system
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Does it alert on power failure even when the farm&apos;s internet is down?</li>
            <li>How long does the alarm unit run on its battery?</li>
            <li>Does it keep calling down a list until someone acknowledges?</li>
            <li>Will a cut sensor wire or a silent wireless sensor raise an alarm?</li>
            <li>Can it log every alarm and acknowledgement?</li>
            <li>Can it trigger emergency ventilation directly?</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Frequently asked questions
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            What should a poultry house alarm monitor?
          </h3>
          <p>
            At minimum high and low temperature, power or phase failure, and ventilation. Most farms also add humidity, water flow, fire and, increasingly, ammonia and CO₂.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            How do remote poultry monitoring alerts work?
          </h3>
          <p>
            Sensors report to an alarm unit or gateway, which compares readings against limits. When a limit is broken it calls, texts or sends app alerts to a list of people, escalating until someone acknowledges.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Do wireless poultry sensors work inside metal houses?
          </h3>
          <p>
            Yes, with planning. Metal cladding blocks radio signals, so gateways or repeaters are placed inside or close to each house, and sensor placement is checked for coverage during installation.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            What happens if the power fails?
          </h3>
          <p>
            A properly designed alarm system has its own battery backup and a communication path independent of mains power, so a power failure is itself one of the first alarms sent.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Developing sensors or alarm hardware for poultry houses?{" "}
          <Link href="/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Get in touch</Link> — see also{" "}
          <ArticleServiceLink locale="en" href="/poultry-farming" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Poultry Monitoring Systems</ArticleServiceLink> and <ArticleServiceLink locale="en" href="/emergency-detection" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Emergency Detection</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Planning a Poultry Monitoring Project?"
        description="Tell us about your houses and what you need to watch — we'll help you choose sensors, alarm logic and connectivity."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Poultry Monitoring"
        secondaryHref="/poultry-farming"
        secondaryLocale="en"
      />
    </>
  );
}
