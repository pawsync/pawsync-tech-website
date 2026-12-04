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
  title: "Bodenfeuchtesensoren für die smarte Bewässerung: Typen & Einbau | PawSync",
  description:
    "Praxisleitfaden zu Bodenfeuchtesensoren für die smarte Bewässerung: kapazitive Sensoren, TDR, Tensiometer und Gipsblöcke, Einbautiefe und Kalibrierung.",
  alternates: buildAlternates("de", "blog/soil-moisture-sensors-smart-irrigation"),
  openGraph: buildOpenGraph("de", "blog/soil-moisture-sensors-smart-irrigation", {
    url: "/blog/soil-moisture-sensors-smart-irrigation/og-de.jpg",
    alt: "Diagramm: Bodenfeuchtesensoren in flacher, mittlerer und tiefer Wurzelzone melden per Funk an ein Gateway; die Bewässerungssteuerung öffnet ein Ventil, wenn der Wurzelraum unter einen Schwellenwert austrocknet",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/soil-moisture-sensors-smart-irrigation/og-de.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "de",
  route: "blog/soil-moisture-sensors-smart-irrigation",
  headline: "Bodenfeuchtesensoren für die smarte Bewässerung: Typen, Einbautiefe und Genauigkeit",
  description: metadata.description ?? "",
  image: "/blog/soil-moisture-sensors-smart-irrigation/og-de.jpg",
});

export default function BlogArticleSoilMoistureSensorsDe() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="de" items={[{ label: "Blog", href: "/de/blog" }, { label: "Bodenfeuchtesensoren" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering-Notizen</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Bodenfeuchtesensoren für die smarte Bewässerung: Typen, Einbautiefe und Genauigkeit
        </h1>
        <ArticleDate route="blog/soil-moisture-sensors-smart-irrigation" locale="de" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Ein <Link href="/de/smart-irrigation" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">smartes Bewässerungssystem</Link> ist nur so gut wie seine Informationen über den Boden. Bodenfeuchtesensoren zeigen, wann der Wurzelraum austrocknet und wie tief eine Bewässerung tatsächlich gekommen ist – so wird bewässert, wenn die Kultur es braucht, und nicht nach Kalender. Dieser Leitfaden erklärt die wichtigsten Sensortypen, wo sie hingehören und worauf man bei der Genauigkeit achten muss.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Zwei Sensorfamilien
          </h2>

          <p>
            Bodenfeuchtesensoren messen eine von zwei Größen. <strong>Wassergehalt-Sensoren</strong> schätzen, wie viel Wasser im Boden ist, meist als volumetrischer Wassergehalt (Vol.-%). <strong>Wasserspannungs-Sensoren</strong> (Saugspannung) messen, wie fest der Boden das Wasser hält – näher an dem, was eine Pflanzenwurzel tatsächlich spürt. Beide eignen sich zur Steuerung, werden aber unterschiedlich gelesen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Kapazitive und FDR-Sensoren (Wassergehalt)
          </h3>

          <p>
            Der häufigste Typ in der modernen smarten Bewässerung. Ein elektrisches Feld um die Sonde verändert sich mit dem Bodenwasser. Günstig, kontinuierlich messend und gut für die Funkübertragung geeignet. Die Haken: Temperatur und Salzgehalt beeinflussen die Werte, und für genaue Absolutwerte müssen sie auf den jeweiligen Boden kalibriert werden.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            TDR-Sensoren (Wassergehalt)
          </h3>

          <p>
            Die Zeitbereichsreflektometrie misst, wie schnell ein Impuls entlang der Sonde läuft. Genauer und weniger salzempfindlich als einfache kapazitive Sonden, aber teurer – verbreitet in Forschung und Sonderkulturen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Tensiometer (Wasserspannung)
          </h3>

          <p>
            Ein wassergefülltes Rohr mit poröser Keramikspitze. Laut Beratungsliteratur reagiert das Tensiometer am schnellsten unter den Spannungssensoren, braucht aber auch die meiste Pflege: Es muss nachgefüllt werden und fällt in sehr trockenem Boden aus. Für sandige und tonige Böden gibt es unterschiedliche Spitzen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Gipsblöcke und Granulatsensoren (Wasserspannung)
          </h3>

          <p>
            Gipsblöcke und Granulatsensoren (etwa Watermark) schätzen die Saugspannung über den elektrischen Widerstand. Günstig und wartungsarm, mit größerem Messbereich im Trockenen als Tensiometer, aber träger in der Reaktion.
          </p>

          <figure>
            <Image
              src="/blog/soil-moisture-sensors-smart-irrigation/diagram-de.webp"
              alt="Diagramm: Bodenfeuchtesensoren in flacher, mittlerer und tiefer Wurzelzone melden per Funk an ein Gateway; die Bewässerungssteuerung öffnet ein Ventil, wenn der Wurzelraum unter einen Schwellenwert austrocknet"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Sensoren in mehreren Tiefen des Wurzelraums, eine Funkverbindung und eine Steuerung, die bewässert, wenn die Bodenfeuchte unter einen Sollwert fällt.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Wo die Sensoren hingehören
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>In den aktiven Wurzelraum</strong> – nicht an die Oberfläche. Für viele Feldkulturen heißt das Sensoren in zwei oder drei Tiefen.</li>
            <li><strong>Ein tiefer Sensor unterhalb der Wurzeln</strong> – wird er nach der Bewässerung nass, versickert Wasser ungenutzt.</li>
            <li><strong>An repräsentativen Stellen</strong> – typischer Boden, typische Pflanzen, im benetzten Bereich von Tropf- oder Mikrosprinklern.</li>
            <li><strong>Eine Messstation pro Bewirtschaftungszone</strong> – Flächen mit anderer Bodenart oder Kultur brauchen eigene Sensoren.</li>
          </ul>

          <p>
            Guter Bodenkontakt ist so wichtig wie der Ort: Lufteinschlüsse um die Sonde führen zu falschen Trocken-Werten.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Von Messwerten zu Bewässerungsentscheidungen
          </h2>

          <p>
            Bestimmen Sie die <em>Feldkapazität</em> Ihres Bodens – den Wert 12 bis 24 Stunden nach starkem Regen oder Bewässerung, wenn freies Wasser abgelaufen ist. Legen Sie dann einen Bewässerungspunkt fest, an dem Sie bewässern, bevor die Kultur Stress bekommt. Viele Betriebe bewässern, wenn etwa die Hälfte des pflanzenverfügbaren Wassers verbraucht ist, angepasst an Kultur und Entwicklungsstadium. Bei Spannungssensoren wird die Feldkapazität häufig mit etwa 33 kPa (Zentibar) angesetzt.
          </p>

          <p>
            Achten Sie auch auf den Kurvenverlauf nach jeder Bewässerung: Bewegt sich der tiefe Sensor nie, kam das Wasser nicht nach unten; springt er stark an, wurde zu viel gegeben.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Funk und Automatisierung
          </h2>

          <p>
            Feldsensoren verteilen sich meist über viele Hektar ohne Stromanschluss, daher sind stromsparende Funktechniken wie LoRaWAN oder Mobilfunk mit einem solargeladenen Logger pro Station üblich. Eine Steuerung kann dann Ventile automatisch öffnen, wenn eine Zone ihren Bewässerungspunkt erreicht – oder einfach die Landwirtin oder den Landwirt benachrichtigen. Eine Studie aus dem Jahr 2025 zitiert einen Versuch, in dem smarte Bewässerung den Wasserverbrauch um rund 20 % senkte, indem die Bodenfeuchte in einem festgelegten Band gehalten wurde – die Ergebnisse hängen stark von Kultur, Boden und Klima ab, das Prinzip ist aber stets dasselbe.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Häufige Fehler
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Der Werkskalibrierung auf ungewöhnlichen Böden vertrauen – mit einer Bodenprobe gegenprüfen.</li>
            <li>Ein einziger Sensor in einer Tiefe für das ganze Feld.</li>
            <li>Sonden außerhalb des benetzten Bereichs der Tropfschläuche.</li>
            <li>Den Einfluss des Salzgehalts auf kapazitive Messungen ignorieren.</li>
            <li>Daten sammeln, aber nie Bewässerungspunkte oder Alarme festlegen.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Häufige Fragen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Welcher Bodenfeuchtesensor ist für die Bewässerung am besten?
          </h3>
          <p>
            Kapazitive Sensoren sind die übliche Wahl für die kontinuierliche Funküberwachung, weil sie günstig und wartungsarm sind. Tensiometer reagieren in feuchten Böden am schnellsten, Granulatsensoren eignen sich günstig für trockenere Bedingungen, und TDR bietet die höchste Genauigkeit zu höherem Preis.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wie tief sollten Bodenfeuchtesensoren eingebaut werden?
          </h3>
          <p>
            Im aktiven Wurzelraum, typischerweise in zwei oder drei Tiefen, plus einer unterhalb der Wurzeln zur Erkennung von Versickerung. Die genauen Tiefen hängen von der Kultur und ihrer Wurzeltiefe ab.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Müssen Bodenfeuchtesensoren kalibriert werden?
          </h3>
          <p>
            Wassergehalt-Sensoren werden von Bodenart, Temperatur und Salzgehalt beeinflusst; eine Kalibrierung auf Ihren Boden verbessert die Genauigkeit. Auch unkalibriert zeigen sie zuverlässig Trends und wann der Boden austrocknet.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Können Bodenfeuchtesensoren die Bewässerung automatisch steuern?
          </h3>
          <p>
            Ja. An eine Steuerung angeschlossen, öffnen sie Ventile, wenn eine Zone ihren Bewässerungspunkt erreicht, und stoppen beim Zielwert – oder sie benachrichtigen einfach einen Menschen, der entscheidet.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Sie brauchen Bodensensoren, Logger oder Bewässerungssteuerungen für Ihren Betrieb oder Ihr Produkt?{" "}
          <Link href="/de/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Kontaktieren Sie uns</Link> – siehe auch{" "}
          <ArticleServiceLink locale="de" href="/de/smart-irrigation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Smarte Bewässerung</ArticleServiceLink> und <ArticleServiceLink locale="de" href="/de/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Umweltüberwachung</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Sie planen ein Projekt zur smarten Bewässerung?"
        description="Erzählen Sie uns von Kulturen, Böden und Wasserquelle – wir helfen bei Sensoren, Anbindung und Steuerlogik."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Smarte Bewässerung"
        secondaryHref="/de/smart-irrigation"
        secondaryLocale="de"
      />
    </>
  );
}
