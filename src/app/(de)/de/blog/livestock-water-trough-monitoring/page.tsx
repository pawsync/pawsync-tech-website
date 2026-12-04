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
  title: "Tränken- und Wassertanküberwachung für Weidetiere | PawSync",
  description:
    "Wie die Fernüberwachung von Tränken und Wassertanks funktioniert: Ultraschall-, Druck- und Schwimmersensoren, LoRaWAN oder Satellit und Alarme, die Leckagen früh erkennen.",
  alternates: buildAlternates("de", "blog/livestock-water-trough-monitoring"),
  openGraph: buildOpenGraph("de", "blog/livestock-water-trough-monitoring", {
    url: "/blog/livestock-water-trough-monitoring/og-de.jpg",
    alt: "Diagramm: Füllstandssensoren an Tank und Tränke und ein Durchflussmesser an der Leitung melden über LoRaWAN, Mobilfunk oder Satellit an eine App mit Alarmen für niedrigen Stand, schnellen Abfall und fehlendes Nachfüllen",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/livestock-water-trough-monitoring/og-de.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "de",
  route: "blog/livestock-water-trough-monitoring",
  headline: "Tränkenüberwachung per Fernzugriff: Sensoren, Funkanbindung und Alarme",
  description: metadata.description ?? "",
  image: "/blog/livestock-water-trough-monitoring/og-de.jpg",
});

export default function BlogArticleWaterTroughMonitoringDe() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="de" items={[{ label: "Blog", href: "/de/blog" }, { label: "Tränkenüberwachung" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering-Notizen</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Tränkenüberwachung per Fernzugriff: Sensoren, Funkanbindung und Alarme
        </h1>
        <ArticleDate route="blog/livestock-water-trough-monitoring" locale="de" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Die Kontrolle der Tränken ist einer der häufigsten Gründe für die tägliche Runde über die Weiden – und eine Tränke, die sich nicht mehr füllt, kann bei Hitze innerhalb eines Tages zum Tierschutzproblem werden. <strong>Die Fernüberwachung der Wasserversorgung</strong> ersetzt diese Kontrollen durch einen Sensor und einen Alarm. Sie ist oft der beste Einstieg in die <Link href="/de/livestock-technology" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">Weidetier-Überwachung</Link>, weil die Technik fest montiert, einfach zu versorgen und schnell rentabel ist.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Was gemessen werden sollte
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Tank-Füllstand</strong> – wie viel Wasser gespeichert ist und wie schnell es abnimmt.</li>
            <li><strong>Tränke-Füllstand</strong> – ob die Tiere dort, wo sie trinken, tatsächlich Wasser haben. Ein voller Tank mit klemmendem Schwimmerventil bedeutet trotzdem eine leere Tränke.</li>
            <li><strong>Durchfluss oder Pumpenstatus</strong> – ob Wasser durch die Leitung fließt und ob Pumpe oder Windrad laufen.</li>
            <li><strong>Niederschlag</strong> (optional) – Kontext für Nachfüllung und Verbrauch.</li>
          </ul>

          <figure>
            <Image
              src="/blog/livestock-water-trough-monitoring/diagram-de.webp"
              alt="Diagramm: Füllstandssensoren an Tank und Tränke und ein Durchflussmesser an der Leitung melden über LoRaWAN, Mobilfunk oder Satellit an eine App mit Alarmen für niedrigen Stand, schnellen Abfall und fehlendes Nachfüllen"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Füllstand messen, Verlauf beobachten, nur das melden, was einen Menschen braucht: wenig Wasser, schneller Abfall oder keine Nachfüllung.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Sensortypen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Ultraschall
          </h3>

          <p>
            Über dem Wasser montiert, misst er den Abstand zur Oberfläche – nichts berührt das Wasser. Ultraschallsensoren eignen sich gut für offene Tanks und Tränken, doch Schaum, Schmutz, Kondenswasser und Tiere am Gehäuse können Messungen stören, und die Halterung muss scheuernde Rinder aushalten.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Tauchdrucksensor
          </h3>

          <p>
            Ein dichter Sensor am Tankboden misst die Wassertiefe über den Druck. Genau und unabhängig von der Oberfläche, aber er braucht ein Kabel in den Tank und Frostschutz und muss belüftet oder luftdruckkompensiert sein.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Schwimmerschalter
          </h3>

          <p>
            Günstig und sehr zuverlässig für eine Aufgabe: melden, dass der Stand unter einen Punkt gefallen ist. Eine gute Wahl für einen einfachen Alarm &bdquo;Tränke leer&ldquo;.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Durchflussmesser und Pumpensensoren
          </h3>

          <p>
            Ein Durchflussmesser mit Impulsausgang an der Zuleitung zeigt, ob die Tränke nachgefüllt wird. Stromüberwachung an der Pumpe oder ein Vibrationssensor am Windrad zeigt, ob die Quelle überhaupt arbeitet.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Anbindung: wie der Messwert nach Hause kommt
          </h2>

          <p>
            Wasserstellen sind oft die entlegensten Punkte eines Betriebs. Drei Optionen decken fast jeden Fall ab:
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>LoRaWAN</strong> – eigene Gateways decken im offenen Gelände mehrere Kilometer ab; ideal, wenn viele Wasserstellen in Reichweite liegen. Siehe unseren <Link href="/de/blog/lorawan-farm-network-planning" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Leitfaden zur LoRaWAN-Planung</Link>.</li>
            <li><strong>Mobilfunk</strong> – am schnellsten installiert, wo die Abdeckung stabil ist.</li>
            <li><strong>Satellit</strong> – für abgelegene Brunnen und Tränken außerhalb jeder Gateway- oder Netzabdeckung, etwa auf Almen. Praxisversuche in Australien zeigten, dass satellitengestützte Tank- und Tränkenüberwachung an abgelegenen Standorten zuverlässig und wirtschaftlich ist.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Alarme, die wirklich zählen
          </h2>

          <p>
            Ein Füllstand im Dashboard hilft nur, wenn jemand hinsieht. Der Nutzen liegt in wenigen, gut durchdachten Alarmen:
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Niedriger Stand</strong> – unter einem für diese Tränke oder diesen Tank festgelegten Wert.</li>
            <li><strong>Schneller Abfall</strong> – der Stand sinkt schneller als bei normalem Verbrauch; meist ein Leck, ein Rohrbruch oder eine umgestoßene Tränke.</li>
            <li><strong>Keine Nachfüllung</strong> – die Tränke erholt sich nach dem Trinken nicht; Hinweis auf Schwimmerventil, verstopfte Leitung oder Pumpenausfall.</li>
            <li><strong>Sensor stumm</strong> – das Gerät hat sich nicht gemeldet; das Problem kann auch die Überwachung selbst sein.</li>
          </ul>

          <p>
            Wenn ein Zustand erst über mehrere Messungen bestehen muss, bevor alarmiert wird, und statt einer Flut ein Alarm plus Erinnerung kommt, bleiben Alarme vertrauenswürdig.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Energie und Robustheit
          </h2>

          <p>
            Die meisten Wassersensoren melden alle 15 bis 60 Minuten und laufen damit jahrelang mit einer Lithiumzelle oder mit kleinem Solarmodul praktisch unbegrenzt. Gehäuse müssen zur echten Umgebung passen: UV, Hitze, Frost, Hochdruckreiniger und Tiere, die reiben, lecken und kauen. Kabel und Gehäuse möglichst außer Reichweite montieren.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Wo Sie anfangen sollten
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Listen Sie alle Wasserstellen auf und wie oft sie heute kontrolliert werden.</li>
            <li>Beginnen Sie mit den entlegenen Stellen, die die längste Fahrt oder das größte Risiko bedeuten.</li>
            <li>Prüfen Sie an jeder Stelle die Abdeckung, bevor Sie zwischen LoRaWAN, Mobilfunk und Satellit wählen.</li>
            <li>Legen Sie pro Standort Alarme für niedrigen Stand, schnellen Abfall und fehlendes Nachfüllen fest – und wer sie erhält.</li>
            <li>Ergänzen Sie Durchfluss- oder Pumpensensoren, wo Nachfüllprobleme häufig sind.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Häufige Fragen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wie funktioniert die Fernüberwachung von Tränken?
          </h3>
          <p>
            Ein Füllstandssensor in oder über Tränke oder Tank misst in festen Abständen und sendet den Wert über ein stromsparendes Funknetz an eine App. Die App verfolgt den Verlauf und alarmiert, wenn Wasser knapp wird, zu schnell sinkt oder nicht nachläuft.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Welcher Sensor eignet sich für einen Wassertank auf der Weide?
          </h3>
          <p>
            Tauchdrucksensoren sind genau und unempfindlich gegen Schaum; Ultraschallsensoren berühren das Wasser nicht. Für einen einfachen Alarm bei niedrigem Stand ist ein Schwimmerschalter günstig und zuverlässig.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Funktioniert die Überwachung ohne Mobilfunk?
          </h3>
          <p>
            Ja. LoRaWAN-Sensoren melden an ein Gateway, das Sie selbst installieren, satellitengestützte Sensoren direkt an Satelliten – beide brauchen kein Handynetz an der Wasserstelle.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wie oft sollte ein Tränkensensor melden?
          </h3>
          <p>
            Üblich sind 15 bis 60 Minuten. Das reicht, um ein Leck oder fehlendes Nachfüllen noch am selben Tag zu erkennen, und hält die Akkulaufzeit im Bereich von Jahren.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Sie brauchen Füllstandssensoren oder Gateways für Ihren Betrieb und Ihre Tiere?{" "}
          <Link href="/de/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Kontaktieren Sie uns</Link> – siehe auch{" "}
          <ArticleServiceLink locale="de" href="/de/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Weidetier-Überwachung</ArticleServiceLink> und <ArticleServiceLink locale="de" href="/de/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Umweltüberwachung</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Sie planen ein Projekt zur Wasserüberwachung?"
        description="Sagen Sie uns, wie viele Wasserstellen Sie haben und wo – wir helfen bei Sensoren, Anbindung und Alarmen."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Weidetier-Überwachung"
        secondaryHref="/de/livestock-technology"
        secondaryLocale="de"
      />
    </>
  );
}
