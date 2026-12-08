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
  title: "Poultry Farm Automation: Controllers, Ventilation & Sensors | PawSync",
  description:
    "A practical guide to poultry farm automation: what a house controller runs, how ventilation moves from minimum to tunnel mode, lighting programs, feed and water lines, and the sensors behind it.",
  alternates: buildAlternates("en", "blog/poultry-farm-automation"),
  openGraph: buildOpenGraph("en", "blog/poultry-farm-automation", {
    url: "/blog/poultry-farm-automation/og.jpg",
    alt: "Diagram: temperature, humidity, static pressure, feed weight and water meter readings feed a poultry house controller, which runs fans and inlets, heaters and cooling, lighting, and feed and water lines, with alarms to the farmer",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/poultry-farm-automation/og.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "en",
  route: "blog/poultry-farm-automation",
  headline: "Poultry Farm Automation: How Controllers Run Ventilation, Lighting, Feed and Water",
  description: metadata.description ?? "",
  image: "/blog/poultry-farm-automation/og.jpg",
});

export default function BlogArticlePoultryFarmAutomation() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: "Poultry Farm Automation" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering Notes</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Poultry Farm Automation: How Controllers Run Ventilation, Lighting, Feed and Water
        </h1>
        <ArticleDate route="blog/poultry-farm-automation" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          A modern poultry house is run by a controller, not by hand. Fans, inlets, heaters, cooling pads, lights, feed lines and drinkers all respond to sensor readings and programs set for the age of the flock. This guide explains what <strong>poultry farm automation</strong> covers, how the main systems work together, and what to check so the automation works for you, building on our <Link href="/poultry-farming" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">poultry monitoring</Link> work.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            What a poultry house controller runs
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Ventilation</strong>: exhaust fans, air inlets, curtains and tunnel doors.</li>
            <li><strong>Heating and cooling</strong>: brooders and heaters for young birds; evaporative cooling pads in hot weather.</li>
            <li><strong>Lighting</strong>: light and dark periods by age, with dimming that simulates sunrise and sunset.</li>
            <li><strong>Feed and water</strong>: feed lines and bin weighing, drinker lines and water meters.</li>
            <li><strong>Records and alarms</strong>: daily logs of temperature, feed and water, and alarms when limits are broken.</li>
          </ul>

          <p>
            The controller&apos;s job is consistency. It works 24 hours a day and adjusts to conditions that change faster than a person can walk the house.
          </p>

          <figure>
            <Image
              src="/blog/poultry-farm-automation/diagram.webp"
              alt="Diagram: temperature, humidity, static pressure, feed weight and water meter readings feed a poultry house controller, which runs fans and inlets, heaters and cooling, lighting, and feed and water lines, with alarms to the farmer"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Sensors feed one controller; the controller runs the house and raises an alarm when something stops responding.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ventilation: minimum, transitional and tunnel
          </h2>

          <p>
            Ventilation is the heart of the automation, and it runs in stages.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Minimum ventilation
          </h3>

          <p>
            In cold weather, timer-driven fans bring in just enough outside air to remove moisture and ammonia without chilling the birds. University of Maryland extension advises keeping relative humidity between 50% and 70%, and raising minimum ventilation as it approaches 65%.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Transitional ventilation
          </h3>

          <p>
            As the house warms, the controller switches from timer-driven to temperature-driven ventilation. Inlets controlled by static pressure and some of the large fans remove heat without a draught on the birds.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Tunnel ventilation
          </h3>

          <p>
            In hot weather, fans at one end and openings at the other create high air speed along the house, cooling the birds by wind chill, often with evaporative pads. Extension specialists recommend staying in minimum or transitional mode as long as possible before switching to tunnel.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Static pressure: the number that makes ventilation work
          </h2>

          <p>
            Inlets only direct air properly if the house is tight. Mississippi State University extension gives a static-pressure test target of at least 0.13–0.15 inches of water column (about 32–37 Pa) for curtain-sided houses and 0.20–0.22 inches (about 50–55 Pa) for solid sidewalls. A house that cannot reach this burns more fuel and cannot hold an even environment, however good the controller.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Programs follow the flock
          </h2>

          <p>
            Controllers lower the target temperature step by step as the flock ages, often by half a degree to a degree Fahrenheit a day, to avoid sudden changes. Lighting programs set day length by age. The program is only as good as its settings: a target entered a few degrees wrong grows the whole flock at that wrong temperature, so check settings against your integrator&apos;s or breed company&apos;s guide.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Feed and water data: the early warning in plain sight
          </h2>

          <p>
            Bin load cells and water meters tell you how much the flock eats and drinks every day. A sudden drop in water use is often the first sign of a blocked line, a health problem or a ventilation fault, frequently before feed intake changes. Good automation charts these daily and alarms on unusual changes.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Automation still needs a backup
          </h2>

          <p>
            Auburn University&apos;s extension service warns that even the best electronic controllers will fail sooner or later. Plan for it: a backup thermostat or controller for critical fans and curtain drops, a generator, and an independent <Link href="/blog/poultry-house-alarm-systems" className="font-semibold text-[var(--ts-dark-green)] hover:underline">alarm system</Link> that calls people when power, ventilation or the controller itself fails.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Adding automation to existing houses
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Start with sensing: wireless temperature and humidity sensors at bird height, a static-pressure sensor and a water meter per house.</li>
            <li>Test house tightness before tuning the ventilation program.</li>
            <li>Upgrade the controller or add a second one as backup for the critical stages.</li>
            <li>Connect feed bin weighing and water meters so consumption is logged every day.</li>
            <li>Set alarms and a call list before relying on remote access.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Frequently asked questions
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            What does poultry farm automation include?
          </h3>
          <p>
            Typically ventilation (fans, inlets, curtains, tunnel doors), heating and evaporative cooling, lighting programs, feed lines and bin weighing, drinker lines and water meters, all run by a house controller that logs data and raises alarms.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            What is the difference between minimum and tunnel ventilation?
          </h3>
          <p>
            Minimum ventilation runs fans on a timer in cold weather to remove moisture and ammonia without chilling the birds. Tunnel ventilation uses fans at one end of the house to create high air speed that cools birds in hot weather. Transitional ventilation sits between the two.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Why does static pressure matter in a poultry house?
          </h3>
          <p>
            Static pressure controls how fast air enters through the inlets and where it goes. If the house leaks, the controller cannot reach the target pressure, fresh air enters in the wrong places, and fuel use rises.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Can older poultry houses be automated?
          </h3>
          <p>
            Yes. Wireless sensors, a modern controller, water meters and bin weighing can be added without rebuilding the house. Checking and sealing the house first makes the new automation far more effective.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Developing controllers, sensors or monitoring for poultry houses?{" "}
          <Link href="/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Get in touch</Link> — see also{" "}
          <ArticleServiceLink locale="en" href="/poultry-farming" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Poultry Monitoring Systems</ArticleServiceLink> and <ArticleServiceLink locale="en" href="/farm-automation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Farm Automation</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Planning a Poultry Automation Project?"
        description="Tell us about your houses and what you want to automate. We'll help you choose sensors, controllers and alarms."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Poultry Monitoring"
        secondaryHref="/poultry-farming"
        secondaryLocale="en"
      />
    </>
  );
}
