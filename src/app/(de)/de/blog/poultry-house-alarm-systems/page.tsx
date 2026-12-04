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
  title: "Alarmanlage für Geflügelställe & Fernüberwachung | PawSync",
  description:
    "Was eine Alarmanlage und Fernüberwachung im Geflügelstall abdecken sollte – Temperatur, Strom, Lüftung, Wasser – und wie Alarme schnell die richtige Person erreichen.",
  alternates: buildAlternates("de", "blog/poultry-house-alarm-systems"),
  openGraph: buildOpenGraph("de", "blog/poultry-house-alarm-systems", {
    url: "/blog/poultry-house-alarm-systems/og-de.jpg",
    alt: "Diagramm: Funksensoren für Temperatur, Luftfeuchte, Strom, Lüftung, Wasser und Ammoniak im Geflügelstall melden an eine Alarmzentrale mit Akkupufferung, die eine Alarmkette per Anruf, SMS und App benachrichtigt",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/poultry-house-alarm-systems/og-de.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "de",
  route: "blog/poultry-house-alarm-systems",
  headline: "Alarmanlagen für Geflügelställe: Was überwacht werden sollte und wie Fernalarme funktionieren",
  description: metadata.description ?? "",
  image: "/blog/poultry-house-alarm-systems/og-de.jpg",
});

export default function BlogArticlePoultryHouseAlarmsDe() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="de" items={[{ label: "Blog", href: "/de/blog" }, { label: "Alarmanlagen für Geflügelställe" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering-Notizen</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Alarmanlagen für Geflügelställe: Was überwacht werden sollte und wie Fernalarme funktionieren
        </h1>
        <ArticleDate route="blog/poultry-house-alarm-systems" locale="de" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          In einem belegten Geflügelstall kann ein Ausfall von Lüftung oder Strom innerhalb von Minuten gefährlich werden. Deshalb gehört eine Alarmanlage zu jedem <Link href="/de/poultry-farming" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">System zur Geflügelstallüberwachung</Link> – und deshalb ersetzen moderne Funksensoren und Fernalarme zunehmend die Sirene, die nur hört, wer gerade auf dem Hof ist. Dieser Leitfaden zeigt, was überwacht werden sollte, wie Alarme zugestellt werden und was Sie prüfen sollten, bevor Sie einem System vertrauen.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Warum Geflügelställe Alarmanlagen brauchen
          </h2>

          <p>
            Broiler- und Legehennenställe sind auf Lüfter, Heizungen, Kühlpads und Licht angewiesen, die ununterbrochen laufen. Fällt eine Lüftergruppe oder die Stromversorgung aus, kann sich die Temperatur bei hoher Besatzdichte schnell verändern. Der Stallklimacomputer regelt den Stall; eine unabhängige Alarmanlage ist dafür da, einen Menschen zu informieren, wenn Regelung, Strom oder Technik ausfallen.
          </p>

          <figure>
            <Image
              src="/blog/poultry-house-alarm-systems/diagram-de.webp"
              alt="Diagramm: Funksensoren für Temperatur, Luftfeuchte, Strom, Lüftung, Wasser und Ammoniak im Geflügelstall melden an eine Alarmzentrale mit Akkupufferung, die eine Alarmkette per Anruf, SMS und App benachrichtigt"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Sensoren im Stall, eine Alarmzentrale mit eigenem Akku und eine Alarmkette, die weiterruft, bis jemand reagiert.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Was überwacht werden sollte
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Hohe und niedrige Temperatur</strong> – idealerweise an mehreren Stellen und in Tierhöhe, verglichen mit dem Sollwert für das Alter der Herde.</li>
            <li><strong>Strom- und Phasenausfall</strong> – der erste Alarm bei einem Stromausfall und der Auslöser für Notstromaggregat und Notlüftung.</li>
            <li><strong>Lüftung</strong> – Lüfterstatus oder Unterdruck, um einen ausgefallenen Lüfter zu erkennen, bevor sich die Temperatur ändert.</li>
            <li><strong>Luftfeuchte</strong> – hohe Feuchte beeinträchtigt die Einstreuqualität und verstärkt Hitzestress.</li>
            <li><strong>Wasserdurchfluss</strong> – ein plötzlicher Rückgang kann eine verstopfte Leitung bedeuten, ein Anstieg ein Leck.</li>
            <li><strong>Ammoniak und CO₂</strong> – ändern sich langsamer, sind aber wichtig für Tierwohl und Lüftungsentscheidungen. Unser <Link href="/de/blog/poultry-house-air-quality-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Leitfaden zu Luftqualitätssensoren im Geflügelstall</Link> behandelt Auswahl und Platzierung.</li>
            <li><strong>Feuer, Rauch und Einbruch</strong> – oft über dieselbe Alarmzentrale.</li>
            <li><strong>Störungen der Fütterung</strong> – Motorüberlast oder leere Silos.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Wie Alarme Menschen erreichen
          </h2>

          <p>
            Ein Alarm ist nur so gut wie seine Zustellung. Bewährte Systeme rufen eine Liste von Personen der Reihe nach an, schreiben oder senden Push-Nachrichten und eskalieren, bis jemand quittiert. Achten Sie auf:
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Mehrere Kanäle</strong> – Sprachanruf, SMS und App-Benachrichtigung, weil ein Netz ausfallen kann.</li>
            <li><strong>Eine Alarmkette mit Eskalation</strong> – quittiert die erste Person nicht, wird die nächste angerufen.</li>
            <li><strong>Quittierung</strong> – damit alle wissen, dass sich jemand kümmert.</li>
            <li><strong>Eine klare Meldung</strong> – welcher Stall, welcher Sensor, welcher Wert.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Gebaut, um weiterzulaufen, wenn der Strom ausfällt
          </h2>

          <p>
            Die Alarmanlage muss den Ausfall überstehen, den sie meldet. Das bedeutet: Akkupufferung in der Alarmzentrale selbst, ein Übertragungsweg unabhängig vom Internet des Betriebs, Überwachung des Pufferakkus und Eingänge, die ein durchtrenntes Kabel melden, statt still zu versagen. Führende Systeme führen zudem ein manipulationssicheres Alarmprotokoll und können Notlüfter oder Notöffnungen direkt über Relaisausgänge schalten.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Kabelgebundene oder Funksensoren?
          </h2>

          <p>
            Klassische Alarmzentralen nutzen kabelgebundene Eingänge – robust, aber teuer über lange Ställe und mehrere Standorte. <strong>Funksensoren für den Geflügelstall</strong> machen es praktikabel, viele Temperatur- und Feuchtesensoren in Tierhöhe zu platzieren und ältere Ställe ohne neue Verkabelung nachzurüsten. Die Abwägungen sind Batteriewartung und zuverlässige Funkabdeckung in Ställen mit Metallverkleidung – beides mit gutem Design lösbar, aber eine Nachfrage wert.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Regelmäßig testen
          </h2>

          <p>
            Viele Alarmfehler fallen erst im Ernstfall auf: eine alte Nummer in der Alarmkette, ein abgeklemmter Sensor, eine stummgeschaltete Sirene. Planen Sie automatische Testalarme, prüfen Sie die Alarmkette bei jedem Durchgang und dokumentieren Sie, was bei jedem Alarm passiert ist.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Checkliste, bevor Sie einem System vertrauen
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Alarmiert es bei Stromausfall auch dann, wenn das Internet des Betriebs ausgefallen ist?</li>
            <li>Wie lange läuft die Alarmzentrale mit ihrem Akku?</li>
            <li>Ruft sie die Liste so lange ab, bis jemand quittiert?</li>
            <li>Löst ein durchtrenntes Kabel oder ein stummer Funksensor einen Alarm aus?</li>
            <li>Protokolliert sie jeden Alarm und jede Quittierung?</li>
            <li>Kann sie die Notlüftung direkt auslösen?</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Häufige Fragen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Was sollte eine Alarmanlage im Geflügelstall überwachen?
          </h3>
          <p>
            Mindestens hohe und niedrige Temperatur, Strom- oder Phasenausfall und die Lüftung. Die meisten Betriebe ergänzen Luftfeuchte, Wasserdurchfluss, Feuer und zunehmend Ammoniak und CO₂.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wie funktionieren Fernalarme bei der Geflügelstallüberwachung?
          </h3>
          <p>
            Sensoren melden an eine Alarmzentrale oder ein Gateway, das die Werte mit Grenzwerten vergleicht. Wird ein Grenzwert überschritten, ruft das System eine Liste von Personen an, schreibt SMS oder sendet App-Alarme und eskaliert, bis jemand quittiert.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Funktionieren Funksensoren in Ställen mit Metallverkleidung?
          </h3>
          <p>
            Ja, mit Planung. Metall schirmt Funksignale ab, deshalb werden Gateways oder Repeater in oder nahe jedem Stall platziert und die Abdeckung bei der Installation geprüft.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Was passiert bei einem Stromausfall?
          </h3>
          <p>
            Eine richtig ausgelegte Alarmanlage hat einen eigenen Pufferakku und einen netzunabhängigen Übertragungsweg – ein Stromausfall ist dann selbst einer der ersten Alarme, die versendet werden.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Sie entwickeln Sensoren oder Alarmtechnik für Geflügelställe?{" "}
          <Link href="/de/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Kontaktieren Sie uns</Link> – siehe auch{" "}
          <ArticleServiceLink locale="de" href="/de/poultry-farming" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Geflügelstallüberwachung</ArticleServiceLink> und <ArticleServiceLink locale="de" href="/de/emergency-detection" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Notfallerkennung</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Sie planen ein Projekt zur Geflügelstallüberwachung?"
        description="Erzählen Sie uns von Ihren Ställen und was Sie überwachen müssen – wir helfen bei Sensoren, Alarmlogik und Anbindung."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Geflügelstallüberwachung"
        secondaryHref="/de/poultry-farming"
        secondaryLocale="de"
      />
    </>
  );
}
