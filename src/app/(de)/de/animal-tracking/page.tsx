import type { Metadata } from "next";
import {
  Battery,
  Cpu,
  History,
  MapPinned,
  Radio,
  Satellite,
  ShieldCheck,
  Users,
} from "lucide-react";
import Breadcrumb from "@/components/terrasense/Breadcrumb";
import PagePhoto from "@/components/terrasense/PagePhoto";
import Eyebrow from "@/components/terrasense/Eyebrow";
import ServiceScope, { type ServiceScopeCopy } from "@/components/terrasense/ServiceScope";
import ServiceCard from "@/components/terrasense/ServiceCard";
import FarmMapDashboard from "@/components/terrasense/FarmMapDashboard";
import FAQAccordion from "@/components/terrasense/FAQAccordion";
import CTABanner from "@/components/terrasense/CTABanner";
import { buildAlternates, buildOpenGraph } from "@/i18n/config";

export const metadata: Metadata = {
  title: "GPS-Tracker-Entwicklung für Tiere | PawSync",
  description:
    "Individuelle GPS- und GNSS-Tracker für Tiere: stromsparende Leiterplatte, Firmware, LoRa- oder Mobilfunkanbindung und Prototyp.",
  alternates: buildAlternates("de", "animal-tracking"),
  openGraph: buildOpenGraph("de", "animal-tracking"),
};

const capabilities = [
  { icon: Satellite, title: "Echtzeit-GPS-Standort", description: "Geplante oder kontinuierliche Standortaktualisierungen, abgestimmt auf Tier und Anwendungsfall." },
  { icon: MapPinned, title: "Geofence- & Zonenalarme", description: "Alarme können so ausgelegt werden, dass Sie benachrichtigt werden, wenn ein getracktes Tier einen definierten Bereich verlässt." },
  { icon: History, title: "Standortverlauf", description: "Bewegungsspuren für einzelne Tiere oder ganze Gruppen, gespeichert und dargestellt nach Ihren Projektanforderungen." },
  { icon: Users, title: "Mehrtier-Flottenansicht", description: "Ein gemeinsames Dashboard für Haustiere, Herden oder Arbeitstiere, entwickelt als Teil Ihres Projekts." },
  { icon: Radio, title: "Weitreichende Konnektivität", description: "GPS/GNSS kombiniert mit LoRa-, LTE- oder Satelliten-Backhaul, je nach Reichweite." },
  { icon: Battery, title: "Akku-optimiertes Design", description: "Stromsparende Hardware und Firmware, ausgelegt auf ein Ziel von Wochen oder Monaten zwischen den Ladevorgängen." },
  { icon: ShieldCheck, title: "Robuste Gehäuse", description: "Gehäuse, ausgelegt auf Wetter- und Stoßfestigkeit im Feld- und Außeneinsatz." },
  { icon: Cpu, title: "Individuelle Gerätegröße", description: "Halsband-, Ohrmarken- oder Geschirr-Bauformen, passend zur jeweiligen Tierart." },
];

const faqs = [
  { question: "Können Tracking-Geräte ohne Mobilfunkabdeckung funktionieren?", answer: "Ja. Wir entwickeln Systeme rund um LoRa und andere stromsparende Weitverkehrsprotokolle für Standorte mit eingeschränktem oder fehlendem Mobilfunksignal und synchronisieren Daten, sobald ein Gateway oder eine Mobilfunkverbindung erreicht wird." },
  { question: "Wie lange hält der Akku typischerweise?", answer: "Das hängt von Aktualisierungsfrequenz, Konnektivitätsart und Gehäusegröße ab – wir gestalten das Energiebudget nach Ihrem erforderlichen Meldeintervall und Duty-Cycle." },
  { question: "Können Sie mehrere Tierarten mit einer Plattform tracken?", answer: "Ja. Dashboard und Backend können so entwickelt werden, dass sie gemischte Flotten unterstützen (Haustiere, Nutztiere und Arbeitstiere), mit Gerätehardware, die je Tierart dimensioniert ist." },
];

const scope: ServiceScopeCopy = {
  "eyebrow": "Engineering-Dienstleistungen",
  "heading": "So wird ein Tracker-Projekt eingegrenzt",
  "intro": "Tracker-Projekte hängen an Energiebudget, Funktechnik und Gehäusegröße. Diese Punkte klären wir gemeinsam mit Ihnen, bevor eine Platine festgelegt wird.",
  "options": [
    {
      "title": "Leiterplatte für GNSS-Tracker",
      "description": "Kompakte, batteriebetriebene Platine mit GNSS-Empfänger, Antennenplatzierung und Stromversorgung."
    },
    {
      "title": "Stromsparende Firmware",
      "description": "Getaktete Betriebsweise, bewegungsgesteuertes Aufwachen und Meldelogik, abgestimmt auf Ihre Laufzeit."
    },
    {
      "title": "Konnektivität",
      "description": "LoRa-, LTE-M- oder BLE-Übergabe an ein Gateway, gewählt nach Reichweite, Abdeckung und Betriebskosten."
    },
    {
      "title": "Energiebudget & Gehäuse",
      "description": "Akkudimensionierung, Ladeschaltung und Gehäusevorgaben werden gemeinsam geprüft, nicht nacheinander."
    },
    {
      "title": "Prototyp & Feldtest",
      "description": "Prototypen, geprüft gegen Ihr Meldeintervall und Ihre Umgebung, mit dokumentierten Ergebnissen."
    }
  ],
  "stages": [
    "Anforderungsanalyse",
    "Energie- & Funkbudget",
    "Schaltplan & Leiterplatte",
    "Firmware",
    "Prototyp",
    "Feldtest",
    "Fertigungsvorbereitung"
  ],
  "tradeoffsHeading": "Technische Abwägungen",
  "tradeoffs": [
    {
      "title": "Meldeintervall vs. Akkulaufzeit",
      "description": "Häufigere Meldungen verkürzen die Akkulaufzeit. Wir stimmen das Intervall auf Ihren Laufzeitbedarf ab."
    },
    {
      "title": "GNSS-Erfassungszeit vs. Stromverbrauch",
      "description": "Eine schnellere Positionsbestimmung benötigt meist mehr Strom. Die Strategie richtet sich danach, wie oft tatsächlich eine Position gebraucht wird."
    },
    {
      "title": "Reichweite vs. Betriebskosten",
      "description": "Mobilfunk deckt große Flächen ab, verursacht aber Datentarife. LoRa benötigt Gateways, vermeidet in privaten Netzen aber Mobilfunkgebühren pro Gerät."
    },
    {
      "title": "Größe vs. Akkukapazität",
      "description": "Ein Halsbandgerät ist durch Gewicht und Tragekomfort begrenzt – das bestimmt die größtmögliche Akkukapazität."
    }
  ],
  "inquiryHeading": "Angaben, die die Projektabschätzung ermöglichen",
  "inquiry": [
    "Tierart, Größe und typisches Verhalten",
    "Gewünschtes Ortungsintervall und akzeptabler Akkuwechsel",
    "Einsatzumgebung: offenes Gelände, Gebäude, urbane Gebiete",
    "Vorhandene Gateway- oder Mobilfunkinfrastruktur",
    "Zielstückzahl und Zeitplan",
    "Vorhandenes Halsband oder Gehäuse, das integriert werden soll"
  ],
  "linksHeading": "Verwandte Seiten und Artikel",
  "links": [
    {
      "label": "Entwicklung von Haustiergeräten",
      "href": "/de/pet-technology"
    },
    {
      "label": "Nutztier-Tracking-Hardware",
      "href": "/de/livestock-technology"
    },
    {
      "label": "Vom Prototyp zur Serie (Artikel)",
      "href": "/de/blog/iot-hardware-development-process"
    },
    {
      "label": "So funktionieren virtuelle Weidezäune (Artikel)",
      "href": "/de/blog/virtual-fencing-collars"
    },
    {
      "label": "Sensoren für die Weidetier-Überwachung (Artikel)",
      "href": "/de/blog/livestock-monitoring-sensors"
    },
    {
      "label": "LoRaWAN-Netz für den Hof planen (Artikel)",
      "href": "/de/blog/lorawan-farm-network-planning"
    },
    {
      "label": "GPS-Ortung für Rinder: Ohrmarke oder Halsband (Artikel)",
      "href": "/de/blog/gps-cattle-tracking"
    }
  ],
  "note": "Dieser Bereich beschreibt individuelle Engineering-Dienstleistungen. Referenzdesigns auf unserer Projektseite sind Konzepte und Prototypen, keine käuflichen Produkte."
};

export default function AnimalTrackingPageDe() {
  return (
    <>
      <Breadcrumb locale="de" items={[{ label: "Lösungen", href: "/de/solutions" }, { label: "Tier-Tracking" }]} />

      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8">
        <Eyebrow>Tier-Tracking</Eyebrow>
        <h1 className="mt-3 break-words font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-5xl">Individuelle GPS- & GNSS-Tracker-Entwicklung</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ts-gray)]">
          Wir entwickeln Echtzeit- oder periodische Ortungssysteme, die
          Haustiere, Nutztiere und andere Tiere auffindbar halten – auf dem
          Betrieb oder weit darüber hinaus.
        </p>
      </section>

      <PagePhoto name="tracking-interface" locale="de" />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <FarmMapDashboard locale="de" />
      </section>

      <section className="bg-[var(--ts-dark-green)]/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Funktionen</Eyebrow>
            <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
              Ausgelegt auf zuverlässiges Feld-Tracking
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <ServiceCard key={item.title} locale="de" {...item} />
            ))}
          </div>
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

      <ServiceScope id="tracking-scope" copy={scope} />

      <CTABanner
        heading="Benötigen Sie ein individuelles Tracking-Gerät?"
        description="Wir entwickeln Hardware rund um Ihre Tiere, Ihr Gelände, Ihre Reichweite und Konnektivitätsanforderungen."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Alle Lösungen ansehen"
        secondaryHref="/de/solutions"
      />
    </>
  );
}
