import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  MapPinned,
  Radar,
  Settings2,
  ShieldAlert,
  Smartphone,
  Users,
  Vibrate,
} from "lucide-react";
import Breadcrumb from "@/components/terrasense/Breadcrumb";
import Eyebrow from "@/components/terrasense/Eyebrow";
import ServiceCard from "@/components/terrasense/ServiceCard";
import FarmMapDashboard from "@/components/terrasense/FarmMapDashboard";
import FAQAccordion from "@/components/terrasense/FAQAccordion";
import ServiceScope, { type ServiceScopeCopy } from "@/components/terrasense/ServiceScope";
import CTABanner from "@/components/terrasense/CTABanner";
import { buildAlternates, buildOpenGraph } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Virtuelle Einzäunung mit GPS für Nutztiere | PawSync",
  description:
    "Individuelle Entwicklung virtueller Einzäunung mit GPS für Nutztiere: Halsband-Hardware, Grenzlogik und Alarme, ausgelegt nach Ihren Anforderungen.",
  alternates: buildAlternates("de", "virtual-fencing"),
  openGraph: buildOpenGraph("de", "virtual-fencing"),
};

const capabilities = [
  { icon: Radar, title: "Individuelle, anpassbare Grenzen", description: "Zonen können so ausgelegt werden, dass sie in einer Web- oder mobilen Oberfläche gezeichnet und aktualisiert werden – keine Kabel, keine Pfosten zum Versetzen." },
  { icon: Bell, title: "Bewegungsalarme", description: "Alarme können so ausgelegt werden, dass sie melden, wenn sich ein Tier einer Grenze nähert oder sie überschreitet." },
  { icon: MapPinned, title: "Unterstützung mehrerer Zonen", description: "Weideflächen rotieren oder separate Zonen für verschiedene Gruppen verwalten." },
  { icon: Smartphone, title: "Fernkonfiguration", description: "Grenzen können so ausgelegt werden, dass sie sich vom Feld oder Büro aus aktualisieren lassen, ohne Vor-Ort-Einsatz." },
  { icon: Vibrate, title: "Akustische & haptische Signale", description: "Progressive Halsbandsignale können so ausgelegt werden, dass sie ein Tier warnen, bevor es die Grenze erreicht." },
  { icon: ShieldAlert, title: "Alarme bei Grenzannäherung", description: "Frühwarnalarme können für Tiere ausgelegt werden, die sich schnell auf eine Grenze zubewegen." },
  { icon: Users, title: "Mehrtier-Zonen", description: "Grenzen für einzelne Tiere oder ganze Herden gleichzeitig verwalten." },
  { icon: Settings2, title: "Tracking-Integration", description: "Lässt sich mit individuell entwickelter GPS-Tracking-Hardware zu einem System aus Standort und Grenze kombinieren." },
];

const faqs = [
  { question: "Ersetzt die virtuelle Einzäunung physische Zäune vollständig?", answer: "Sie kann die Abhängigkeit von physischer Einzäunung in vielen Umgebungen verringern, aber der richtige Ansatz hängt von Gelände, Tierart und örtlichen Vorschriften ab – wir helfen Ihnen zu beurteilen, was passt." },
  { question: "Wie lernt ein Tier die Grenze kennen?", answer: "Halsbänder verwenden typischerweise ein progressives Audiosignal und in manchen Systemen zusätzlich einen kurzen, sanften Impuls, der dem Tier die Möglichkeit gibt, umzukehren, bevor es die Grenze erreicht." },
  { question: "Können Zonen aus der Ferne geändert werden?", answer: "Das ist möglich: Änderungen der Grenzen über eine Web- oder mobile Oberfläche können eingeplant werden, sodass keine Hardware versetzt werden muss." },
  { question: "Wie lange hält der Akku eines virtuellen Zaun-Halsbands?", answer: "Das hängt vor allem davon ab, wie oft das Halsband eine GPS-Position bestimmt und Daten sendet, dazu von der Funktechnik und einer eventuellen Solarladung. Wir legen das Energiebudget nach der benötigten Laufzeit aus und wählen Positionsintervall und Hardware passend dazu." },
  { question: "Was ist der Unterschied zwischen einem GPS-Halsband für Rinder und einem virtuellen Zaun?", answer: "Ein GPS-Tracking-Halsband meldet, wo ein Tier ist. Ein Halsband für die virtuelle Einzäunung speichert zusätzlich die Grenze und gibt dem Tier Signale, wenn es sich dem Rand nähert. Dafür braucht es mehr Rechenleistung, Signal-Hardware und ein knapperes Energiebudget." },
  { question: "Was passiert, wenn das Halsband GPS- oder Funkempfang verliert?", answer: "Dieses Verhalten muss eingeplant werden. Da die Grenzprüfung auf dem Halsband läuft, stoppt ein Funkausfall die Signale nicht. Fällt GPS aus, sollte das Halsband keine Signale geben statt zu raten, und das Problem melden, sobald es kann." },
  { question: "Eignet sich die virtuelle Einzäunung auch für Pferde, Schafe oder Ziegen?", answer: "Die Bausteine sind dieselben, aber Halsbandgröße, Sitz, Signalgestaltung und Tierverhalten unterscheiden sich je nach Art, und manche Länder schränken Halsbänder mit elektrischem Reiz ein. Tierart und Einsatzland gehören zu den ersten Punkten, die wir prüfen." },
];

const detailsCopy = {
  eyebrow: "So funktioniert es",
  heading: "Aufbau eines virtuellen Zauns mit GPS",
  intro:
    "Ein virtueller Zaun besteht aus einem GPS-Halsband, Grenzregeln und einer Möglichkeit, diese aus der Ferne zu ändern. Das sind die Bausteine, die wir entwickeln, und die Fragen, die jeder davon beantworten muss.",
  items: [
    { title: "GPS-Ortung auf dem Halsband", description: "Ein Satellitenempfänger im Halsband bestimmt die Position des Tieres. Genauigkeit, Häufigkeit der Positionsbestimmung und die Zeit bis zur ersten Position nach dem Aufwachen bestimmen, wie nah an der Grenze das System reagieren kann." },
    { title: "Grenzlogik läuft auf dem Halsband", description: "Das Halsband vergleicht seine Position selbst mit der gespeicherten Grenze, sodass die Signale auch bei Funkausfall funktionieren. Das Netz dient dazu, Zonen zu aktualisieren und Positionen zu melden, nicht für jede einzelne Entscheidung." },
    { title: "Stufenweise Ton- und Vibrationssignale", description: "Nähert sich ein Tier dem Rand, kann das Halsband ein ansteigendes Ton- oder Vibrationssignal geben, damit es umkehren kann. Ob überhaupt ein leichter elektrischer Impuls eingesetzt wird, hängt von der Tierart und den Vorschriften im Einsatzland ab." },
    { title: "Funkanbindung auf der Weide", description: "Halsbänder senden Positionen und empfangen neue Grenzen über LoRaWAN, Mobilfunk (LTE-M oder NB-IoT) oder eine Kombination. Die Wahl hängt von der Netzabdeckung vor Ort, der Tierzahl und der nötigen Datenhäufigkeit ab." },
    { title: "Energie: Akku und Solar", description: "GPS-Positionen, Funknachrichten und Signale verbrauchen Energie. Positionsintervall, ein Solarmodul am Halsband und gezielte Schlafmodi entscheiden, ob ein Halsband eine Weidesaison durchhält oder regelmäßig geladen werden muss." },
    { title: "Mechanik und Tierwohl", description: "Das Halsband muss an einem sich bewegenden, scheuernden Tier sitzen bleiben, Schlamm, Regen und Stöße überstehen und bequem passen. Gewichtsverteilung, Gurtdesign und schnelles Anlegen gehören zum Hardware-Lastenheft." },
  ],
};

const scope: ServiceScopeCopy = {
  eyebrow: "Engineering-Dienstleistungen",
  heading: "So wird ein Projekt zur virtuellen Einzäunung abgegrenzt",
  intro:
    "Jede Herde, jedes Gelände und jede Region ist anders. Deshalb richtet sich ein virtueller Zaun nach dem Standort, bevor ein Halsband gebaut wird. Diese Punkte arbeiten wir gemeinsam mit Ihnen durch.",
  options: [
    { title: "Halsband-Elektronik", description: "GPS-Empfänger, Funk, Signaltreiber, Sensoren und Energiemanagement auf einer Platine, ausgelegt auf Größe und Gewicht des Halsbands." },
    { title: "Firmware und Grenzlogik", description: "Positionsprüfung auf dem Halsband, Signalabfolgen, Zeitplanung der GPS-Positionen und sicheres Verhalten bei GPS- oder Netzausfall." },
    { title: "Netz und Gateways", description: "LoRaWAN, Mobilfunk oder beides, geplant auf Basis einer Funkmessung auf den tatsächlichen Weideflächen." },
    { title: "Software für Grenzen und Herde", description: "Zonen zeichnen und zeitlich planen, Alarme, und Daten an eine bestehende Hofplattform oder ein eigens erstelltes Dashboard." },
    { title: "Prototyp und Pilot", description: "Zuerst eine kleine Serie Halsbänder an einer begrenzten Tiergruppe, um Sitz, Akkulaufzeit und Grenzverhalten zu prüfen." },
  ],
  stages: ["Anforderungen", "Konzept", "Halsband-Prototyp", "Firmware", "Pilot", "Vorbereitung der Serie"],
  tradeoffsHeading: "Technische Abwägungen",
  tradeoffs: [
    { title: "Positionsintervall vs. Akkulaufzeit", description: "Häufige GPS-Positionen halten die Grenze genau, leeren aber den Akku. Halsbänder können Positionen nur dann häufiger bestimmen, wenn ein Tier nahe am Rand ist." },
    { title: "LoRaWAN vs. Mobilfunk", description: "LoRaWAN spart Energie und braucht ein eigenes Gateway; Mobilfunk braucht kein Gateway, hängt aber von der Netzabdeckung auf der Weide ab und verbraucht mehr Energie." },
    { title: "Halsbandgewicht vs. Akku und Solar", description: "Ein größerer Akku oder ein Solarmodul halten länger, machen das Halsband aber schwerer und größer. Die richtige Balance hängt von Tier und Laufzeit ab." },
    { title: "Grenzgenauigkeit vs. Tierwohl", description: "Signale müssen früh genug beginnen, damit das Tier reagieren kann. Deshalb werden Zonen mit einem Abstand statt genau auf der Linie gezeichnet." },
  ],
  inquiryHeading: "Angaben, die die Projektabschätzung ermöglichen",
  inquiry: [
    "Tierart, Herdengröße und Weidesystem",
    "Größe und Gelände der zu verwaltenden Flächen",
    "Mobilfunkabdeckung und Stromversorgung vor Ort",
    "Wie lange das Halsband zwischen zwei Ladungen laufen muss",
    "Das Land, in dem das System eingesetzt wird",
    "Vorhandene Tracking- oder Hofsoftware, die angebunden werden soll",
  ],
  linksHeading: "Verwandte Seiten und Artikel",
  links: [
    { label: "Virtuelle Zaun-Halsbänder: so funktionieren sie", href: "/de/blog/virtual-fencing-collars" },
    { label: "Tier-Tracking", href: "/de/animal-tracking" },
    { label: "Fernüberwachung von Nutztieren", href: "/de/livestock-technology" },
    { label: "Ein LoRaWAN-Netz für den Hof planen", href: "/de/blog/lorawan-farm-network-planning" },
  ],
  note: "Dieser Abschnitt beschreibt individuelle Engineering-Dienstleistungen. Referenzdesigns auf unserer Projektseite sind Konzepte und Prototypen, keine käuflichen Produkte.",
};

export default function VirtualFencingPageDe() {
  return (
    <>
      <Breadcrumb locale="de" items={[{ label: "Lösungen", href: "/de/solutions" }, { label: "Virtuelle Einzäunung" }]} />

      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8">
        <Eyebrow>Virtuelle Einzäunung</Eyebrow>
        <h1 className="mt-3 break-words font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-5xl">
          GPS- &amp; funkbasierte virtuelle Einzäunung
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ts-gray)]">
          Geben Sie Tieren Freiraum innerhalb festgelegter Zonen, mit
          GPS-Ortung anstelle von – oder ergänzend zu –
          traditioneller Einzäunung. Teil unserer Arbeit zur{" "}
          <Link href="/de/livestock-technology" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">
            Nutztier-Fernüberwachung
          </Link>
          . Die Technik im Halsband erklärt unser{" "}
          <Link href="/de/blog/virtual-fencing-collars" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">
            Beitrag über virtuelle Weidezäune
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <FarmMapDashboard locale="de" />
      </section>

      <section className="bg-[var(--ts-dark-green)]/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Funktionen</Eyebrow>
            <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
              Grenzen ohne Kabel
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <ServiceCard key={item.title} locale="de" {...item} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[var(--ts-gray)]">
            Dies sind individuelle Engineering-Dienstleistungen: Wir
            entwickeln Hardware und Grenzlogik nach Ihren Anforderungen. Es
            handelt sich nicht um Standardprodukte, und das Beispiel auf
            unserer Projektseite ist ein Referenzdesign, keine im Feld
            erprobte Installation.
          </p>
        </div>
      </section>

      <section aria-labelledby="vf-details-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{detailsCopy.eyebrow}</Eyebrow>
          <h2 id="vf-details-heading" className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
            {detailsCopy.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--ts-gray)]">{detailsCopy.intro}</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {detailsCopy.items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[var(--ts-navy)]/8 bg-white p-6 shadow-[0_1px_2px_rgba(14,27,38,0.04)]">
              <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-[var(--ts-navy)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ts-gray)]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <ServiceScope id="vf-scope" copy={scope} />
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

      <CTABanner
        heading="Benötigen Sie ein individuelles System zur virtuellen Einzäunung?"
        description="Wir entwickeln Hardware und Grenzlogik rund um Ihre Tiere und Ihr Gelände."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Alle Lösungen ansehen"
        secondaryHref="/de/solutions"
      />
    </>
  );
}
