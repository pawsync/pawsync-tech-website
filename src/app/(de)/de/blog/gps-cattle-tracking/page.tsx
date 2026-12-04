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
  title: "GPS-Tracker für Rinder: Ohrmarke oder Halsband, LoRaWAN oder Satellit | PawSync",
  description:
    "Wie GPS-Tracker für Rinder funktionieren, wie sich Ohrmarken und Halsbänder bei Genauigkeit und Akkulaufzeit unterscheiden und wann LoRaWAN, Mobilfunk oder Satellit passt.",
  alternates: buildAlternates("de", "blog/gps-cattle-tracking"),
  openGraph: buildOpenGraph("de", "blog/gps-cattle-tracking", {
    url: "/blog/gps-cattle-tracking/og-de.jpg",
    alt: "Diagramm: GPS-Ohrmarke und GPS-Halsband senden Positionen über LoRaWAN, Mobilfunk oder Satellit an eine Karte mit Alarmen",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/gps-cattle-tracking/og-de.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "de",
  route: "blog/gps-cattle-tracking",
  headline: "GPS-Ortung für Rinder: Ohrmarke oder Halsband – und LoRaWAN, Mobilfunk oder Satellit?",
  description: metadata.description ?? "",
  image: "/blog/gps-cattle-tracking/og-de.jpg",
});

export default function BlogArticleGpsCattleTrackingDe() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="de" items={[{ label: "Blog", href: "/de/blog" }, { label: "GPS-Rinderortung" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering-Notizen</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          GPS-Ortung für Rinder: Ohrmarke oder Halsband – und LoRaWAN, Mobilfunk oder Satellit?
        </h1>
        <ArticleDate route="blog/gps-cattle-tracking" locale="de" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Ein <Link href="/de/animal-tracking" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">GPS-Ortungssystem für Rinder</Link> beantwortet eine einfache Frage – wo sind meine Tiere? Die richtige Lösung hängt aber von zwei frühen Entscheidungen ab: Was trägt das Tier, und wie kommt die Position zu Ihnen zurück? Dieser Leitfaden erklärt beides, mit den Abwägungen, die in der Praxis wirklich zählen.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Was ein GPS-Tracker für Rinder eigentlich macht
          </h2>

          <p>
            Jeder Tracker hat zwei getrennte Aufgaben. Ein <strong>GNSS-Empfänger</strong> (GPS plus Galileo, GLONASS oder BeiDou) bestimmt die Position des Tieres. Ein <strong>Funkmodul</strong> sendet diese Position anschließend weiter. Oft heißt es einfach &bdquo;GPS-Tracker&ldquo;, als würde GPS beides erledigen – doch GPS empfängt nur. Die Funkverbindung ist eine eigene Designentscheidung und bestimmt Kosten, Abdeckung und Akkulaufzeit stärker als der Empfänger.
          </p>

          <p>
            Dazu kommen ein Beschleunigungssensor (erkennt Bewegung und spart Energie, wenn das Tier ruht), ein Akku – oft mit kleinem Solarmodul – und eine Firmware, die entscheidet, wie oft eine Position bestimmt und gesendet wird.
          </p>

          <figure>
            <Image
              src="/blog/gps-cattle-tracking/diagram-de.webp"
              alt="Diagramm: GPS-Ohrmarke und GPS-Halsband senden Positionen über LoRaWAN, Mobilfunk oder Satellit an eine Karte mit Alarmen"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Zwei Bauformen, drei Wege nach Hause: Der Tracker bestimmt seine Position, ein separates Funkmodul meldet sie.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ohrmarke oder Halsband?
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            GPS-Ohrmarken
          </h3>

          <p>
            Ohrmarken sind leicht, schnell eingezogen und vertraut, weil Rinder ohnehin Ohrmarken tragen. Ihre Grenzen ergeben sich aus der Größe: kleine Antenne, kleiner Akku, kleine Solarzelle. Eine 2025 veröffentlichte, begutachtete Vergleichsstudie fand GPS-Halsbänder im Stand deutlich genauer (rund 2 m mittlerer Fehler gegenüber etwa 41 m bei den Ohrmarken), und die Ohrmarken lieferten am Tier deutlich seltener eine Position. Dafür waren die Ohrmarken spürbar günstiger – genau das ist die Abwägung.
          </p>

          <p>
            Auch der Halt zählt: Eine ausgerissene Ohrmarke ist ein verlorenes Gerät und eine Datenlücke. In australischen Praxisversuchen mit GPS-Ohrmarken galt eine Haltequote von mindestens 85 % über zwei Jahre als Ziel – ein guter Richtwert für Gespräche mit Anbietern.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            GPS-Halsbänder
          </h3>

          <p>
            Halsbänder bieten Platz für größere Antennen und Akkus und sitzen mit freier Sicht zum Himmel hoch am Hals. Das bringt bessere Genauigkeit, häufigere Positionen und längere Laufzeit. Nachteile sind höhere Kosten pro Tier, Zeitaufwand beim Anlegen und das Nachstellen bei wachsenden Tieren. Halsbänder sind üblich, wo die genaue Position zählt – etwa beim <Link href="/de/virtual-fencing" className="font-semibold text-[var(--ts-dark-green)] hover:underline">virtuellen Zaun</Link>, bei dem die Grenzentscheidung direkt am Tier fällt.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Was passt zu Ihnen?
          </h3>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Viele Tiere, große Flächen, &bdquo;Auf welcher Weide sind sie?&ldquo;</strong> – meist gewinnt die Ohrmarke bei den Kosten pro Tier.</li>
            <li><strong>Weniger Tiere, genaue Positionen, häufige Updates oder Verhaltensdaten</strong> – Halsband.</li>
            <li><strong>Gemischte Herden</strong> – viele Betriebe statten nur Leittiere und Problemtiere aus, nicht jedes Tier.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            LoRaWAN, Mobilfunk oder Satellit
          </h2>

          <p>
            Die Funkverbindung entscheidet, wo der Tracker funktioniert und was der Betrieb kostet.
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>LoRaWAN</strong> – Sie installieren ein oder mehrere Gateways an hohen Punkten; Tracker erreichen sie im offenen Gelände über mehrere Kilometer. Keine Gebühr pro Gerät, sehr wenig Energie pro Nachricht – aber die Abdeckung endet dort, wo Ihre Gateways enden. In Europa gelten im 868-MHz-Band zudem Sendezeitgrenzen. Mehr dazu in unserem <Link href="/de/blog/lorawan-farm-network-planning" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Leitfaden zur LoRaWAN-Planung</Link>.</li>
            <li><strong>Mobilfunk (LTE-M / NB-IoT)</strong> – nichts zu installieren, aber nur nutzbar, wo das Netz reicht, und jedes Gerät braucht einen Datentarif. Gut für kleinere Betriebe mit verlässlicher Abdeckung.</li>
            <li><strong>Satelliten-IoT</strong> – funktioniert fast überall mit Sicht zum Himmel, auch auf Almen und abgelegenen Flächen ohne Netz und ohne sinnvollen Gateway-Standort. Teurer pro Nachricht und mit begrenzter Datenmenge.</li>
          </ul>

          <p>
            Auf großen Flächen ist eine Kombination üblich: LoRaWAN rund um den Hof und die Hauptweiden, Satellit für Tiere, die darüber hinaus ziehen.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Wie oft sollte ein Tracker melden?
          </h2>

          <p>
            Das Meldeintervall ist der größte Hebel für die Akkulaufzeit. Eine Position alle 15 Minuten hält vielleicht Wochen, eine alle paar Stunden kann Jahre halten. Gute Firmware passt das Intervall an das Verhalten an: häufiger, wenn sich ein Tier schnell bewegt oder einen Bereich verlässt, seltener in der Nachtruhe. Fragen Sie Anbieter nach der Laufzeit <em>bei Ihrem Intervall</em>, nicht nach dem Bestfall.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ortung ersetzt keine amtliche Kennzeichnung
          </h2>

          <p>
            GPS-Tracker ergänzen die Pflichtkennzeichnung, sie ersetzen sie nicht: In Deutschland tragen Rinder zwei Ohrmarken und werden in der HIT-Datenbank gemeldet; Schafe und Ziegen müssen EU-weit elektronisch gekennzeichnet sein. Das Ortungssystem kann die amtliche Ohrmarkennummer zu jedem Gerät speichern – das macht die Daten bei Verkauf oder Kontrolle deutlich wertvoller.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Checkliste vor dem Kauf
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Kartieren Sie, wo Ihre Rinder unterwegs sind, und prüfen Sie dort die Funkabdeckung, bevor Sie ein Netz wählen.</li>
            <li>Legen Sie fest, was Sie brauchen: Weide-Ebene, genaue Position oder zusätzlich Verhaltensdaten.</li>
            <li>Bestimmen Sie ein Meldeintervall und vergleichen Sie Akku- und Solarleistung genau bei diesem Intervall.</li>
            <li>Fragen Sie nach Haltequoten bei Ohrmarken und nach dem Anpassen von Halsbändern.</li>
            <li>Klären Sie, wohin die Daten gehen – App, Herdenmanagement-Software oder eine Schnittstelle (API).</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Häufige Fragen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wie genau ist ein GPS-Tracker für Rinder?
          </h3>
          <p>
            Halsbänder mit freier Sicht zum Himmel erreichen typischerweise wenige Meter. Kleine Ohrmarken sind meist ungenauer und bestimmen am Tier seltener eine Position, wegen kleiner Antenne und knappem Energiebudget. Für &bdquo;Auf welcher Weide?&ldquo; reicht das; für genaue Positionen ist das Halsband die sicherere Wahl.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Brauchen GPS-Tracker für Rinder Mobilfunk?
          </h3>
          <p>
            Nur wenn sie über Mobilfunk senden. LoRaWAN-Tracker melden an Gateways, die Sie selbst installieren, Satelliten-Tracker direkt an Satelliten – beide funktionieren auch ohne Handynetz.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wie lange hält der Akku eines Rinder-Trackers?
          </h3>
          <p>
            Von Wochen bis zu mehreren Jahren – abhängig davon, wie oft der Tracker eine Position bestimmt, welche Funktechnik er nutzt und ob er per Solar nachlädt. Das Meldeintervall ist der wichtigste Faktor.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Kann mich ein Tracker warnen, wenn Rinder ausbrechen?
          </h3>
          <p>
            Ja. Ein auf der Karte gezeichneter Geofence löst einen Alarm aus, wenn ein Tracker eine Position außerhalb meldet. Wie schnell, hängt vom Meldeintervall ab – ein Tracker, der alle paar Stunden meldet, kann einen Ausbruch erst Stunden später melden.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Sie brauchen einen Tracker für Ihre Herde, Ihr Gelände oder Ihr Produkt?{" "}
          <Link href="/de/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Kontaktieren Sie uns</Link> – siehe auch{" "}
          <ArticleServiceLink locale="de" href="/de/animal-tracking" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Tierortung</ArticleServiceLink> und <ArticleServiceLink locale="de" href="/de/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Weidetier-Überwachung</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Sie planen ein Projekt zur Rinderortung?"
        description="Erzählen Sie uns von Ihrer Herde, Ihren Flächen und Ihrer Netzabdeckung – wir helfen bei Tracker, Funknetz und Meldeintervall."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Tierortung"
        secondaryHref="/de/animal-tracking"
        secondaryLocale="de"
      />
    </>
  );
}
