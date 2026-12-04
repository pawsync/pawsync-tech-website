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
  title: "Gesundheitsüberwachung bei Rindern: Brunst, Kalbung & Krankheit | PawSync",
  description:
    "Wie Sensoren zur Gesundheitsüberwachung bei Rindern Aktivität, Wiederkauen und Liegeverhalten nutzen, um Brunst, Kalbung und beginnende Erkrankungen zu melden – und wie man Alarme bewertet.",
  alternates: buildAlternates("de", "blog/cattle-health-monitoring-sensors"),
  openGraph: buildOpenGraph("de", "blog/cattle-health-monitoring-sensors", {
    url: "/blog/cattle-health-monitoring-sensors/og-de.jpg",
    alt: "Diagramm: Ein Sensor an Halsband oder Ohrmarke misst Aktivität, Wiederkauen und Liegezeit; die Firmware vergleicht jede Kuh mit ihrem eigenen Normalwert und sendet Brunst-, Kalbe- und Gesundheitsalarme",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/cattle-health-monitoring-sensors/og-de.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "de",
  route: "blog/cattle-health-monitoring-sensors",
  headline: "Gesundheitsüberwachung bei Rindern: Wie Sensoren Brunst, Kalbung und Krankheit früh erkennen",
  description: metadata.description ?? "",
  image: "/blog/cattle-health-monitoring-sensors/og-de.jpg",
});

export default function BlogArticleCattleHealthMonitoringDe() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="de" items={[{ label: "Blog", href: "/de/blog" }, { label: "Tiergesundheit bei Rindern" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering-Notizen</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Gesundheitsüberwachung bei Rindern: Wie Sensoren Brunst, Kalbung und Krankheit früh erkennen
        </h1>
        <ArticleDate route="blog/cattle-health-monitoring-sensors" locale="de" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Ein <Link href="/de/animal-health-monitoring" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">System zur Tiergesundheitsüberwachung</Link> stellt keine Diagnose. Was es gut kann: bemerken, wenn sich das Verhalten eines Tieres verändert – und das geschieht oft, bevor man im Stall etwas sieht. Dieser Leitfaden erklärt, was die Sensoren messen, welche Ereignisse sie erkennen und wie man ein nützliches von einem lauten System unterscheidet.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Was die Sensoren messen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Aktivität
          </h3>

          <p>
            Ein dreiachsiger Beschleunigungssensor an Halsband, Ohrmarke oder Fuß zählt Bewegung. Der Klassiker ist die Brunsterkennung: Kühe in der Brunst bewegen sich deutlich mehr. Aktivitätsbasierte Brunsterkennung reicht bis zu den Pedometern der 1970er-Jahre zurück und ist heute die ausgereifteste Anwendung.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wiederkauen
          </h3>

          <p>
            Sensoren an Halsband oder Ohrmarke schätzen die Wiederkauzeit aus Kiefer- und Kopfbewegungen, manche Halsbänder auch über Geräusche. Gesunde Kühe kauen viele Stunden am Tag wieder; ein deutlicher Rückgang ist eines der frühesten Warnzeichen. Forschung aus der landwirtschaftlichen Beratung verbindet geringeres Wiederkauen rund um die Kalbung mit Erkrankungen wie Metritis, und Veränderungen werden auch mit Ketose und Labmagenverlagerung bei Transitkühen in Verbindung gebracht.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Liegezeit und Haltung
          </h3>

          <p>
            Am Bein befestigte Sensoren messen Liege- und Stehphasen direkt. Veränderungen im Liegeverhalten hängen mit Lahmheit, Hitzestress und der bevorstehenden Kalbung zusammen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Temperatur
          </h3>

          <p>
            Manche Systeme schätzen die Temperatur über Ohrmarke oder Pansenbolus. Trinken und Umgebungsbedingungen beeinflussen die Werte, deshalb funktioniert Temperatur am besten in Kombination mit Verhaltensdaten.
          </p>

          <figure>
            <Image
              src="/blog/cattle-health-monitoring-sensors/diagram-de.webp"
              alt="Diagramm: Ein Sensor an Halsband oder Ohrmarke misst Aktivität, Wiederkauen und Liegezeit; die Firmware vergleicht jede Kuh mit ihrem eigenen Normalwert und sendet Brunst-, Kalbe- und Gesundheitsalarme"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Sensoren erfassen Verhalten – der Nutzen entsteht durch den Vergleich jedes Tieres mit seinem eigenen Normalverhalten.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Welche Ereignisse lassen sich erkennen?
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Brunst</strong> – steigende Aktivität bei sinkender Wiederkauzeit. Die am besten belegte Anwendung und der häufigste Kaufgrund.</li>
            <li><strong>Kalbung</strong> – eine systematische Übersichtsarbeit zur Kalbeerkennung nennt Veränderungen der Wiederkaudauer und der Liegephasen als verlässlichere sensorisch erfassbare Anzeichen; die Kombination mehrerer Indikatoren schnitt besser ab als jeder einzelne.</li>
            <li><strong>Beginnende Erkrankung</strong> – sinkende Wiederkau- und Aktivitätswerte im Vergleich zum eigenen Normalwert, oft einen Tag oder mehr vor sichtbaren Symptomen.</li>
            <li><strong>Hitzestress</strong> – Veränderungen bei Wiederkauen und Aktivität auf Herdenebene an heißen Tagen, besonders zusammen mit <Link href="/de/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Umweltsensoren</Link> im Stall.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Warum der eigene Normalwert wichtiger ist als feste Grenzwerte
          </h2>

          <p>
            Kühe sind verschieden: Was für eine Kuh normales Wiederkauen ist, kann bei einer anderen ein Warnsignal sein. Gute Systeme lernen über mehrere Tage das Muster jedes Tieres und melden <em>Abweichungen</em> davon statt eines festen Werts für die ganze Herde. Beratungsfachleute empfehlen außerdem, die Schwellen an die Herde anzupassen: Eine Stallherde mit kurzem Weg zum Melkstand verhält sich anders als eine Weideherde.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Wie man die Alarmqualität beurteilt
          </h2>

          <p>
            Jedes Alarmsystem macht zwei Arten von Fehlern: übersehene Ereignisse (falsch negativ) und Alarme ohne Befund (falsch positiv). Fragen Sie Anbieter nach beiden Werten, gemessen an einer Referenz wie tierärztlicher Diagnose oder bestätigter Kalbung – und ob die Validierung unabhängig war. Zu viele Fehlalarme, und niemand schaut mehr hin; zu wenige, und echte Fälle bleiben unentdeckt.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Milchvieh und Mutterkühe
          </h2>

          <p>
            Die meisten validierten Systeme wurden für Milchkühe entwickelt, die im Stall stehen oder zweimal täglich durch den Melkstand gehen – Daten lassen sich dort auf kurze Distanz einsammeln. In der Mutterkuhhaltung auf der Weide muss der Sensor die Daten zusätzlich über weite Flächen senden. Das spricht für Ohrmarken und stromsparende Netze wie LoRaWAN oder Satellit und für wenige, aussagekräftige Nachrichten. Unser <Link href="/de/blog/livestock-monitoring-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Leitfaden zu Weidetier-Sensoren</Link> behandelt die Anbindung.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            So starten Sie
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Wählen Sie zuerst ein Problem – meist Brunsterkennung oder Kalbung.</li>
            <li>Klären Sie, wo die Daten ankommen: im Melkstand, im Stall oder auf der Weide.</li>
            <li>Fragen Sie nach unabhängigen Validierungsdaten genau für diesen Einsatz.</li>
            <li>Stimmen Sie mit Ihrer Tierärztin oder Ihrem Tierarzt ab, wie auf Alarme reagiert wird.</li>
            <li>Werten Sie nach den ersten Monaten die Fehlalarme aus und passen Sie die Schwellen an.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Häufige Fragen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Ersetzen Sensoren den Tierarzt?
          </h3>
          <p>
            Nein. Sensoren melden Tiere, deren Verhalten sich verändert hat, damit ein Mensch – und wenn nötig die Tierärztin oder der Tierarzt – sie früher untersucht. Diagnose und Behandlung bleiben in menschlicher Hand.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wie früh erkennt ein Gesundheitsüberwachungssystem Krankheiten?
          </h3>
          <p>
            Das hängt von Erkrankung und System ab, aber Rückgänge bei Wiederkauen und Aktivität zeigen sich oft, bevor klinische Symptome sichtbar werden.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Funktionieren Gesundheits-Halsbänder auch bei Mutterkühen auf der Weide?
          </h3>
          <p>
            Ja, aber die Daten müssen weiter übertragen werden. Systeme für die Weide setzen meist auf Ohrmarken oder Halsbänder mit LoRaWAN, Mobilfunk oder Satellit und senden zusammengefasste Werte statt Rohdaten, um Akku zu sparen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Was ist Wiederkau-Überwachung?
          </h3>
          <p>
            Eine Schätzung, wie lange jede Kuh täglich wiederkaut, erfasst über einen Sensor an Halsband oder Ohrmarke. Da gesunde Kühe viele Stunden täglich wiederkauen, ist ein plötzlicher Rückgang ein frühes Warnzeichen für Krankheit, Kalbung oder Stress.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Sie entwickeln Hardware zur Gesundheitsüberwachung für Rinder oder andere Tierarten?{" "}
          <Link href="/de/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Kontaktieren Sie uns</Link> – siehe auch{" "}
          <ArticleServiceLink locale="de" href="/de/animal-health-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Tiergesundheitsüberwachung</ArticleServiceLink> und <ArticleServiceLink locale="de" href="/de/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Weidetier-Überwachung</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Sie planen ein Projekt zur Gesundheitsüberwachung?"
        description="Sagen Sie uns, welche Tiere und welche Probleme Sie früh erkennen möchten – wir helfen bei Sensoren, Datenwegen und Alarmlogik."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Tiergesundheit"
        secondaryHref="/de/animal-health-monitoring"
        secondaryLocale="de"
      />
    </>
  );
}
