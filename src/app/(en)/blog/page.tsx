import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import Breadcrumb from "@/components/terrasense/Breadcrumb";
import Eyebrow from "@/components/terrasense/Eyebrow";
import CTABanner from "@/components/terrasense/CTABanner";
import { buildAlternates, buildOpenGraph } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Engineering Blog: Animal Tracking & Farm IoT | PawSync",
  description:
    "Engineering notes on animal tracking, farm IoT, virtual fencing, wireless protocols, and building electronics for outdoor environments.",
  alternates: buildAlternates("en", "blog"),
  openGraph: buildOpenGraph("en", "blog"),
};

const articles = [
  {
    title: "Automatic Feeding Systems for Cattle: Feed Pushers and Feeding Robots",
    excerpt: "Feed pushers, feed kitchens and feeding robots: how they work, what they save in labour, and the sensors that keep them reliable.",
    href: "/blog/automatic-feeding-systems-cattle",
    image: "/blog/automatic-feeding-systems-cattle/diagram.webp",
  },
  {
    title: "Poultry Farm Automation: Controllers, Ventilation and Sensors",
    excerpt: "What a poultry house controller runs, how ventilation moves from minimum to tunnel mode, and the sensors that make automation reliable.",
    href: "/blog/poultry-farm-automation",
    image: "/blog/poultry-farm-automation/diagram.webp",
  },
  {
    title: "GPS Cattle Tracking: Ear Tags vs Collars, LoRaWAN vs Satellite",
    excerpt: "How cattle trackers work, ear tags vs collars on accuracy and battery, and when to choose LoRaWAN, cellular or satellite.",
    href: "/blog/gps-cattle-tracking",
    image: "/blog/gps-cattle-tracking/diagram.webp",
  },
  {
    title: "Cattle Health Monitoring: Detecting Heat, Calving and Illness",
    excerpt: "How activity, rumination and lying-time sensors flag heat, calving and early illness, and how to judge alert accuracy.",
    href: "/blog/cattle-health-monitoring-sensors",
    image: "/blog/cattle-health-monitoring-sensors/diagram.webp",
  },
  {
    title: "Remote Water Trough Monitoring for Livestock",
    excerpt: "Ultrasonic, pressure and float sensors, LoRaWAN or satellite links, and alerts that catch leaks before stock go without water.",
    href: "/blog/livestock-water-trough-monitoring",
    image: "/blog/livestock-water-trough-monitoring/diagram.webp",
  },
  {
    title: "Poultry House Alarm Systems: What to Monitor",
    excerpt: "Temperature, power, ventilation and water: what a poultry house alarm should watch, and how to make alerts reach someone fast.",
    href: "/blog/poultry-house-alarm-systems",
    image: "/blog/poultry-house-alarm-systems/diagram.webp",
  },
  {
    title: "Soil Moisture Sensors for Smart Irrigation",
    excerpt: "Capacitance, TDR, tensiometers and granular matrix sensors — plus placement depth, calibration and wireless connectivity.",
    href: "/blog/soil-moisture-sensors-smart-irrigation",
    image: "/blog/soil-moisture-sensors-smart-irrigation/diagram.webp",
  },
  {
    title: "How Virtual Fencing Collars Work: GNSS, Cues and Power Design",
    excerpt: "How a collar knows where the boundary is, how audio and electrical cues are sequenced, and what limits battery life.",
    href: "/blog/virtual-fencing-collars",
    image: "/blog/virtual-fencing-collars/hero.webp",
  },
  {
    title: "Livestock Monitoring Sensors: What Each Sensor Measures",
    excerpt: "GPS, activity, water, gate and fence sensors — what each tells you, how it's powered, and how to connect it across a ranch.",
    href: "/blog/livestock-monitoring-sensors",
    image: "/blog/livestock-monitoring-sensors/hero.webp",
  },
  {
    title: "Ammonia, CO₂ and Humidity Sensors in Poultry Houses",
    excerpt: "Sensor types, placement at bird height, calibration and drift — and why CO₂ auto-calibration fails in a stocked house.",
    href: "/blog/poultry-house-air-quality-sensors",
    image: "/blog/poultry-house-air-quality-sensors/hero.webp",
  },
  {
    title: "From Prototype to Production: The IoT Hardware Development Process",
    excerpt: "Requirements, proof of concept, EVT, DVT and PVT — plus CE, UKCA and FCC certification for connected devices.",
    href: "/blog/iot-hardware-development-process",
    image: "/blog/iot-hardware-development-process/hero.webp",
  },
  {
    title: "Planning a LoRaWAN Network for a Farm",
    excerpt: "Gateway placement, realistic range, EU868 vs. US915, airtime limits and battery life for farm sensor networks.",
    href: "/blog/lorawan-farm-network-planning",
    image: "/blog/lorawan-farm-network-planning/hero.webp",
  },
];

export default function BlogPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Blog" }]} />

      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8">
        <Eyebrow>Blog</Eyebrow>
        <h1 className="mt-3 break-words font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-5xl">
          Engineering notes on animal &amp; farm technology
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ts-gray)]">
          Practical write-ups on the hardware, wireless protocols, and
          design decisions behind connected animal and farm electronics.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.title}
              href={article.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--ts-navy)]/8 bg-white shadow-[0_1px_2px_rgba(14,27,38,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(14,27,38,0.16)]"
            >
              {article.image ? (
                <Image
                  src={article.image}
                  alt=""
                  width={1752}
                  height={897}
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[2/1] h-auto w-full border-b border-[var(--ts-navy)]/8 object-cover"
                />
              ) : (
                <div className="flex aspect-[2/1] w-full items-center justify-center border-b border-[var(--ts-navy)]/8 bg-gradient-to-br from-[var(--ts-dark-green)]/10 to-[var(--ts-green)]/15">
                  <Newspaper className="h-10 w-10 text-[var(--ts-dark-green)]/70" aria-hidden="true" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-[family-name:var(--font-manrope)] text-lg font-bold leading-snug text-[var(--ts-navy)]">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ts-gray)]">{article.excerpt}</p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ts-dark-green)]">
                  Read article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner
        heading="Have a Topic You'd Like Us to Cover?"
        description="If there's an animal-tech or farm IoT question you'd like answered, let us know."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
