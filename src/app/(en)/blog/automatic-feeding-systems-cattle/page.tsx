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
  title: "Automatic Feeding Systems for Dairy & Beef Cattle: A Guide | PawSync",
  description:
    "How automatic feeding systems for dairy and beef cattle work, from feed pushers to feed kitchens and feeding robots, what they save in labour, and which sensors keep them reliable.",
  alternates: buildAlternates("en", "blog/automatic-feeding-systems-cattle"),
  openGraph: buildOpenGraph("en", "blog/automatic-feeding-systems-cattle", {
    url: "/blog/automatic-feeding-systems-cattle/og.jpg",
    alt: "Diagram: a feed kitchen with silos and bunkers supplies a feeding robot that weighs and mixes rations and delivers them to the feed fence, while load cells, level sensors and robot status report to an app with alerts",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/automatic-feeding-systems-cattle/og.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "en",
  route: "blog/automatic-feeding-systems-cattle",
  headline: "Automatic Feeding Systems for Cattle: Feed Pushers, Feeding Robots and What to Monitor",
  description: metadata.description ?? "",
  image: "/blog/automatic-feeding-systems-cattle/og.jpg",
});

export default function BlogArticleAutomaticFeedingSystems() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: "Automatic Feeding Systems" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering Notes</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Automatic Feeding Systems for Cattle: Feed Pushers, Feeding Robots and What to Monitor
        </h1>
        <ArticleDate route="blog/automatic-feeding-systems-cattle" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Feeding is one of the most time-consuming daily jobs on a cattle farm. <strong>Automatic feeding systems</strong> take over some or all of it: pushing feed back to the fence, mixing rations, and delivering them in small portions around the clock. This guide explains the main levels of automation, what research says they save, and the <Link href="/smart-feeding" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">sensors and monitoring</Link> that keep an unattended system working.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Three levels of automation
          </h2>

          <p>
            Automatic feeding is not one product. Most farms move through it in steps, and each step can be bought on its own.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            1. Automatic feed pushers
          </h3>

          <p>
            A small robot drives along the feed alley and pushes feed back to the fence, day and night. Cows can always reach the ration without anyone climbing onto a tractor. Some newer pushers also remix and aerate the feed as they push. It is the cheapest entry point and usually needs only guide strips or a mapped route.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            2. Automatic feed delivery
          </h3>

          <p>
            A rail-mounted or self-driving wagon delivers a ration that a person still mixes or loads once or twice a day. The machine then feeds each group several times a day in smaller portions.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            3. Fully automatic feeding systems
          </h3>

          <p>
            A <strong>feed kitchen</strong> stores silage, hay and concentrates in bunkers and silos. A crane or conveyor picks up the components, a robot weighs and mixes them into a ration for each group, and delivers it to the fence as often as programmed. The farmer&apos;s daily job shrinks to keeping the kitchen filled.
          </p>

          <figure>
            <Image
              src="/blog/automatic-feeding-systems-cattle/diagram.webp"
              alt="Diagram: a feed kitchen with silos and bunkers supplies a feeding robot that weighs and mixes rations and delivers them to the feed fence, while load cells, level sensors and robot status report to an app with alerts"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Store, weigh and mix, deliver, push up: each step can be automated, and each needs a sensor that tells you when it stops.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            What automation saves
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Labour.</strong> A survey of 22 Dutch dairy farms with milking robots found feeding labour fell from 33.2 to 16.4 seconds per cow per day with automatic feeding, about half. Researchers at the Bavarian State Research Center (LfL) estimate 20–30% less total working time on farms with a feeding robot.</li>
            <li><strong>Flexibility.</strong> Feeding no longer fixes the farmer&apos;s day. The system runs at night and at weekends.</li>
            <li><strong>Fresher feed, more often.</strong> Small portions several times a day keep feed fresh at the fence and reduce sorting and waste.</li>
          </ul>

          <p>
            More is not always better. A Danish trial on a robotic-milking farm compared 3 and 10 feed pushes per day and found no increase in feeding activity or milk yield from the extra pushes. Set the frequency for your herd and barn, then measure.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            What to monitor in an automatic feeding system
          </h2>

          <p>
            An unattended system is only as good as its ability to tell you when something goes wrong. These are the measurements that matter:
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Silo and bunker levels</strong>: so you refill before a component runs out and the ration changes without anyone noticing.</li>
            <li><strong>Load cells on the mixer or wagon</strong>: the actual weight of each component and each delivered ration, not just the programmed one.</li>
            <li><strong>Robot status and faults</strong>: stalled, stuck, battery low or off its route.</li>
            <li><strong>Feed left at the fence</strong>: optical or level sensing shows whether groups are eating what they are given.</li>
            <li><strong>Power and motor faults</strong>: augers, conveyors and cranes that stop or overload.</li>
          </ul>

          <p>
            Feed data becomes far more useful next to animal data. A drop in intake in one group, combined with lower rumination from <Link href="/blog/cattle-health-monitoring-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">cattle health sensors</Link>, is an early warning that is easy to miss when the two live in separate systems.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Before you invest
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Measure how many hours a day feeding takes today, including mixing, delivery and push-up.</li>
            <li>Start with the step that saves the most time: often a feed pusher.</li>
            <li>Check the barn: alley widths, slopes, doors and space for a feed kitchen.</li>
            <li>Plan the alarms first: who is told when a silo is low or the robot stops, and how.</li>
            <li>Ask how the system&apos;s data can be exported or connected to your herd software.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Frequently asked questions
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            What is an automatic feeding system for cattle?
          </h3>
          <p>
            A system that takes over some or all of the daily feeding work: pushing feed back to the fence, mixing rations, and delivering them to each group in small portions around the clock, with little or no manual handling.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            How much labour does automatic feeding save?
          </h3>
          <p>
            A survey of Dutch dairy farms found feeding labour roughly halved, from 33.2 to 16.4 seconds per cow per day. Bavarian researchers estimate 20–30% less total working time on farms with a feeding robot.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Does feeding more often increase milk yield?
          </h3>
          <p>
            Not automatically. A Danish trial found no gain in feeding activity or milk yield from 10 versus 3 daily feed pushes. Frequency should be tuned to the herd, the ration and the barn.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            What sensors does an automatic feeding system need?
          </h3>
          <p>
            At minimum: silo and bunker level sensors, load cells for weighing, robot status and fault alarms, and power monitoring. Measuring feed left at the fence adds insight into what each group actually eats.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Developing sensors, controllers or monitoring for feeding equipment?{" "}
          <Link href="/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Get in touch</Link> — see also{" "}
          <ArticleServiceLink locale="en" href="/smart-feeding" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Smart Feeding Systems</ArticleServiceLink> and <ArticleServiceLink locale="en" href="/farm-automation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Farm Automation</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Planning a Feeding Automation Project?"
        description="Tell us about your herd, your barn and your feeding routine. We'll help you choose the sensors, controllers and alarms that keep it running."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Farm Automation"
        secondaryHref="/farm-automation"
        secondaryLocale="en"
      />
    </>
  );
}
