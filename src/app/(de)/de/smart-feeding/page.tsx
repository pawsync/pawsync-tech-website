import type { Metadata } from "next";
import {
  ArrowDown,
  Cpu,
  Gauge,
  Hash,
  History,
  MonitorSmartphone,
  Settings2,
  ShieldAlert,
  UtensilsCrossed,
} from "lucide-react";
import Breadcrumb from "@/components/terrasense/Breadcrumb";
import PagePhoto from "@/components/terrasense/PagePhoto";
import Eyebrow from "@/components/terrasense/Eyebrow";
import ServiceScope, { type ServiceScopeCopy } from "@/components/terrasense/ServiceScope";
import ServiceCard from "@/components/terrasense/ServiceCard";
import FAQAccordion from "@/components/terrasense/FAQAccordion";
import CTABanner from "@/components/terrasense/CTABanner";
import { buildAlternates, buildOpenGraph } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Entwicklung intelligenter Futterautomaten | PawSync",
  description:
    "Entwicklung intelligenter Futterautomaten: Portionssteuerung, Wägezellenmessung, RFID-Erkennung und App-Anbindung.",
  alternates: buildAlternates("de", "smart-feeding"),
  openGraph: buildOpenGraph("de", "smart-feeding"),
};

const capabilities = [
  { icon: Settings2, title: "Geplante Ausgabe", description: "Automatisierte Fütterung nach konfigurierbarem täglichem oder mehrfachem Zeitplan." },
  { icon: Gauge, title: "Portionskontrolle", description: "Ausgabemengen je Tier oder Gruppe, mit einer Genauigkeit, die während der Entwicklung kalibriert wird." },
  { icon: Hash, title: "RFID-Tieridentifikation", description: "Erkennung einzelner Tiere, um die richtige Futterration an das richtige Tier auszugeben." },
  { icon: UtensilsCrossed, title: "Futterstandssensoren", description: "Füllstandserfassung kann so ausgelegt werden, dass sie warnt, bevor ein Behälter oder Silo leer ist." },
  { icon: ShieldAlert, title: "Stau- & Störungserkennung", description: "Die Störungserkennung kann so ausgelegt werden, dass sie alarmiert, wenn ein Motor, eine Förderschnecke oder eine Ausgabeleitung nicht korrekt funktioniert." },
  { icon: MonitorSmartphone, title: "Fernüberwachung", description: "Fütterungsstatus und -verlauf können über ein Smartphone- oder Web-Dashboard einsehbar gemacht werden, das für Ihr Projekt entwickelt wird." },
  { icon: History, title: "Verbrauchsverlauf", description: "Futterverbrauch über die Zeit verfolgen, um Trends oder Auffälligkeiten frühzeitig zu erkennen." },
  { icon: Cpu, title: "Individuelle Controller", description: "Fütterungscontroller, ausgelegt auf Ihre Anlage und Tierart." },
];

const flow = [
  { icon: UtensilsCrossed, label: "Futtersilo / Behälter" },
  { icon: Gauge, label: "Füllstandssensor" },
  { icon: Cpu, label: "Controller" },
  { icon: Settings2, label: "Futtermotor / Förderschnecke" },
  { icon: MonitorSmartphone, label: "Dashboard" },
];

const faqs = [
  { question: "Kann das System einzelne Tiere identifizieren?", answer: "Ja – RFID-Identifikation kann eingeplant werden, damit das System unterschiedliche Futterrationen oder Futtermengen an verschiedene Tiere ausgibt, die dieselbe Fütterungsstation nutzen." },
  { question: "Was passiert, wenn die Futterleitung sich staut?", answer: "Die Störungserkennung kann ein Motor- oder Ausgabeproblem melden und einen Alarm senden, statt stillschweigend nicht mehr zu füttern." },
  { question: "Kann ich Futterstände aus der Ferne überwachen?", answer: "Ja – Füllstandssensoren an Behältern oder Silos können so ausgelegt werden, dass sie an ein Dashboard melden, mit Alarmen bei niedrigem Futterstand nach Ihrem Zeitplan." },
];

const scope: ServiceScopeCopy = {
  "eyebrow": "Engineering-Dienstleistungen",
  "heading": "Was ein Futterautomaten-Projekt umfasst",
  "intro": "Futterautomaten verbinden Elektronik, Sensorik und Dosiermechanik. Wir entwickeln Elektronik und Firmware und stimmen den mechanischen Teil mit Ihnen ab.",
  "options": [
    {
      "title": "Steuerplatine für Futterautomaten",
      "description": "Motoransteuerung, Sensorschnittstellen und Energieverwaltung, ausgelegt auf die Dosierhardware."
    },
    {
      "title": "Portions- & Dosierfirmware",
      "description": "Zeitpläne, Portionssteuerung sowie die Erkennung von Verstopfung und Störungen in der Firmware."
    },
    {
      "title": "Füllstand- & Wägezellenmessung",
      "description": "Wägezellen- oder Füllstandsmessung, kalibriert für Ihren Behälter und Ihr Futter."
    },
    {
      "title": "RFID-Erkennung (optional)",
      "description": "Tieridentifikation für selektive Fütterung, integriert in die Steuerung."
    },
    {
      "title": "App- & Datenanbindung",
      "description": "Fütterungsverlauf und Fernsteuerung über den Datenweg Gerät–App."
    }
  ],
  "stages": [
    "Anforderungsanalyse",
    "Architektur",
    "Schaltplan & Leiterplatte",
    "Firmware",
    "Prototyp",
    "Test",
    "Fertigungsvorbereitung"
  ],
  "tradeoffsHeading": "Technische Abwägungen",
  "tradeoffs": [
    {
      "title": "Dosiergenauigkeit vs. Behältergröße",
      "description": "Größere Behälter fassen mehr Futter, benötigen aber stabilere Messung und Kalibrierung, damit die Portionen konstant bleiben."
    },
    {
      "title": "Netz- vs. Akkubetrieb",
      "description": "Netzbetrieb ermöglicht durchgehende Dosierung und Messung; Akkubetrieb begrenzt Motorlaufzeit und Meldungen."
    },
    {
      "title": "Lokale Steuerung vs. Cloud",
      "description": "Zeitgesteuerte Fütterung kann direkt auf der Steuerung laufen; Daten werden bei verfügbarer Verbindung mit der App synchronisiert."
    },
    {
      "title": "Mechanik & Gehäuse",
      "description": "Dosiermechanik und Gehäuse werden oft mit einem mechanischen Partner oder Ihrem Team entwickelt; wir integrieren die Elektronik."
    }
  ],
  "inquiryHeading": "Angaben, die die Projektabschätzung ermöglichen",
  "inquiry": [
    "Tierart, Anzahl und Fütterungshäufigkeit",
    "Futterart und Behälterkapazität",
    "Verfügbare Stromquelle (Netz oder Akku)",
    "Konnektivitäts- und App-Anforderungen",
    "Ob RFID-Identifikation benötigt wird",
    "Zielstückzahl und Zeitplan"
  ],
  "linksHeading": "Verwandte Seiten und Artikel",
  "links": [
    {
      "label": "Entwicklung von Haustiergeräten",
      "href": "/de/pet-technology"
    },
    {
      "label": "Individuelle Elektronik & Firmware",
      "href": "/de/custom-electronics"
    },
    {
      "label": "Nutztier-Fütterungsüberwachung",
      "href": "/de/livestock-technology"
    },
    {
      "label": "Vom Prototyp zur Serie (Artikel)",
      "href": "/de/blog/iot-hardware-development-process"
    },
    {
      "label": "Automatische Fütterungssysteme für Rinder (Artikel)",
      "href": "/de/blog/automatic-feeding-systems-cattle"
    }
  ],
  "note": "Dieser Bereich beschreibt individuelle Engineering-Dienstleistungen. Referenzdesigns auf unserer Projektseite sind Konzepte und Prototypen, keine käuflichen Produkte."
};

export default function SmartFeedingPageDe() {
  return (
    <>
      <Breadcrumb locale="de" items={[{ label: "Lösungen", href: "/de/solutions" }, { label: "Intelligente Fütterung" }]} />

      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8">
        <Eyebrow>Intelligente Fütterung</Eyebrow>
        <h1 className="mt-3 break-words font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-5xl">Entwicklung intelligenter Futterautomaten & Fütterungssysteme</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ts-gray)]">
          Wir entwickeln automatisierte Fütterungsgeräte mit Zeitplänen,
          Portionskontrolle, Sensoren und Fernüberwachung für Haustiere,
          Nutztiere und Mehrtieranlagen.
        </p>
      </section>

      <PagePhoto name="rfid-feeder" locale="de" />

      {/* Flow diagram */}
      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-center rounded-3xl border border-[var(--ts-navy)]/8 bg-[var(--ts-dark-green)]/5 p-6 sm:p-8">
          {flow.map((step, i) => (
            <div key={step.label} className="flex w-full max-w-xs flex-col items-center">
              <div className="flex w-full items-center gap-3 rounded-xl border border-[var(--ts-navy)]/8 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(14,27,38,0.04)]">
                <step.icon className="h-4 w-4 shrink-0 text-[var(--ts-dark-green)]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[var(--ts-navy)]">{step.label}</span>
              </div>
              {i < flow.length - 1 && (
                <ArrowDown className="my-1.5 h-4 w-4 shrink-0 text-[var(--ts-green)]" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--ts-dark-green)]/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Funktionen</Eyebrow>
            <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
              Fütterung, automatisiert und nachvollziehbar
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <ServiceCard key={item.title} locale="de" {...item} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[var(--ts-gray)]">
            Dies sind individuelle Engineering-Dienstleistungen, keine
            Standardprodukte. Dashboards, Apps und Alarme werden pro Projekt
            entwickelt, und der Fütterungscontroller auf unserer Projektseite
            ist ein Referenzdesign, keine im Feld erprobte Installation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
            Häufige Fragen
          </h2>
        </div>
        <div className="mt-10">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <ServiceScope id="feeder-scope" copy={scope} />

      <CTABanner
        heading="Benötigen Sie einen individuellen Fütterungscontroller?"
        description="Wir entwickeln Hardware rund um Ihr Futtersystem, Ihre Tierart und Ihr Anlagenlayout."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Alle Lösungen ansehen"
        secondaryHref="/de/solutions"
      />
    </>
  );
}
