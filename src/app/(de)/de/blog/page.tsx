import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import Breadcrumb from "@/components/terrasense/Breadcrumb";
import Eyebrow from "@/components/terrasense/Eyebrow";
import CTABanner from "@/components/terrasense/CTABanner";
import { buildAlternates, buildOpenGraph } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Engineering-Blog: Tier-Tracking & Agrar-IoT | PawSync",
  description:
    "Engineering-Notizen zu Tier-Tracking, Agrar-IoT, virtueller Einzäunung, Funkprotokollen und dem Bau von Elektronik für den Außeneinsatz.",
  alternates: buildAlternates("de", "blog"),
  openGraph: buildOpenGraph("de", "blog"),
};

const articles = [
  {
    title: "Automatische Fütterungssysteme für Rinder: Anschieber und Fütterungsroboter",
    excerpt: "Futteranschieber, Futterküche und Fütterungsroboter: wie sie funktionieren, was sie an Arbeitszeit sparen und welche Sensoren sie zuverlässig machen.",
    href: "/de/blog/automatic-feeding-systems-cattle",
    image: "/blog/automatic-feeding-systems-cattle/diagram-de.webp",
  },
  {
    title: "Automatisierung im Geflügelstall: Steuerung, Lüftung und Sensoren",
    excerpt: "Was ein Stallcomputer steuert, wie die Lüftung von Mindest- zu Tunnellüftung wechselt und welche Sensoren die Automatisierung zuverlässig machen.",
    href: "/de/blog/poultry-farm-automation",
    image: "/blog/poultry-farm-automation/diagram-de.webp",
  },
  {
    title: "GPS-Ortung für Rinder: Ohrmarke oder Halsband, LoRaWAN oder Satellit",
    excerpt: "Wie Rinder-Tracker funktionieren, Ohrmarke vs. Halsband bei Genauigkeit und Akku, und wann LoRaWAN, Mobilfunk oder Satellit passt.",
    href: "/de/blog/gps-cattle-tracking",
    image: "/blog/gps-cattle-tracking/diagram-de.webp",
  },
  {
    title: "Gesundheitsüberwachung bei Rindern: Brunst, Kalbung und Krankheit erkennen",
    excerpt: "Wie Aktivitäts-, Wiederkau- und Liegezeitsensoren Brunst, Kalbung und beginnende Erkrankungen melden – und wie man die Alarmqualität bewertet.",
    href: "/de/blog/cattle-health-monitoring-sensors",
    image: "/blog/cattle-health-monitoring-sensors/diagram-de.webp",
  },
  {
    title: "Tränkenüberwachung per Fernzugriff",
    excerpt: "Ultraschall-, Druck- und Schwimmersensoren, LoRaWAN oder Satellit – und Alarme, die Leckagen melden, bevor die Tiere ohne Wasser sind.",
    href: "/de/blog/livestock-water-trough-monitoring",
    image: "/blog/livestock-water-trough-monitoring/diagram-de.webp",
  },
  {
    title: "Alarmanlagen für Geflügelställe: Was überwacht werden sollte",
    excerpt: "Temperatur, Strom, Lüftung und Wasser: Was eine Stall-Alarmanlage überwachen sollte und wie Alarme schnell jemanden erreichen.",
    href: "/de/blog/poultry-house-alarm-systems",
    image: "/blog/poultry-house-alarm-systems/diagram-de.webp",
  },
  {
    title: "Bodenfeuchtesensoren für die smarte Bewässerung",
    excerpt: "Kapazitive Sensoren, TDR, Tensiometer und Granulatsensoren – dazu Einbautiefe, Kalibrierung und Funkanbindung.",
    href: "/de/blog/soil-moisture-sensors-smart-irrigation",
    image: "/blog/soil-moisture-sensors-smart-irrigation/diagram-de.webp",
  },
  {
    title: "Virtueller Weidezaun: Wie GNSS-Halsbänder funktionieren",
    excerpt: "Geofencing im Halsband, Abfolge von Ton- und Stromsignal, Energiebedarf – und die aktuelle Rechtslage in Deutschland und Österreich.",
    href: "/de/blog/virtual-fencing-collars",
    image: "/blog/virtual-fencing-collars/hero-de.webp",
  },
  {
    title: "Sensoren für die Weidetier-Überwachung",
    excerpt: "GPS, Aktivität, RFID, Tränke, Tor und Weidezaun – was jeder Sensor misst, wie er versorgt und über große Flächen vernetzt wird.",
    href: "/de/blog/livestock-monitoring-sensors",
    image: "/blog/livestock-monitoring-sensors/hero-de.webp",
  },
  {
    title: "Ammoniak-, CO₂- und Feuchtesensoren im Geflügelstall",
    excerpt: "Sensortypen, Montage auf Tierhöhe, Kalibrierung und Drift – und warum die CO₂-Autokalibrierung im belegten Stall versagt.",
    href: "/de/blog/poultry-house-air-quality-sensors",
    image: "/blog/poultry-house-air-quality-sensors/hero-de.webp",
  },
  {
    title: "Vom Prototyp zur Serie: Der Ablauf der IoT-Elektronikentwicklung",
    excerpt: "Anforderungen, Machbarkeitsnachweis, EVT, DVT und PVT – plus CE-Kennzeichnung, RED und Cyber Resilience Act.",
    href: "/de/blog/iot-hardware-development-process",
    image: "/blog/iot-hardware-development-process/hero-de.webp",
  },
  {
    title: "Ein LoRaWAN-Netz für den Hof planen",
    excerpt: "Gateway-Standort, realistische Reichweite, EU868 und Duty Cycle sowie Batterielaufzeit für landwirtschaftliche Sensornetze.",
    href: "/de/blog/lorawan-farm-network-planning",
    image: "/blog/lorawan-farm-network-planning/hero-de.webp",
  },
];

export default function BlogPageDe() {
  return (
    <>
      <Breadcrumb locale="de" items={[{ label: "Blog" }]} />

      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8">
        <Eyebrow>Blog</Eyebrow>
        <h1 className="mt-3 break-words font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-5xl">
          Engineering-Notizen zu Tier- &amp; Hoftechnologie
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ts-gray)]">
          Praxisnahe Beiträge zu Hardware, Funkprotokollen und
          Designentscheidungen hinter vernetzter Tier- und Hofelektronik.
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
                  Artikel lesen
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner
        heading="Möchten Sie, dass wir ein bestimmtes Thema behandeln?"
        description="Haben Sie eine Frage zu Tiertechnologie oder Agrar-IoT, die wir hier beantworten sollen? Lassen Sie es uns wissen."
        primaryLabel="Kontaktieren Sie uns"
        primaryHref="/de/contact"
      />
    </>
  );
}
