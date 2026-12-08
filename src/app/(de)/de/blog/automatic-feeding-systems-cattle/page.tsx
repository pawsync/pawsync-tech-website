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
  title: "Automatische Fütterungssysteme für Milchvieh & Rinder | PawSync",
  description:
    "Wie automatische Fütterungssysteme für Milchvieh und Rinder funktionieren – vom Futteranschieber über die Futterküche bis zum Fütterungsroboter –, was sie an Arbeitszeit sparen und welche Sensoren sie zuverlässig machen.",
  alternates: buildAlternates("de", "blog/automatic-feeding-systems-cattle"),
  openGraph: buildOpenGraph("de", "blog/automatic-feeding-systems-cattle", {
    url: "/blog/automatic-feeding-systems-cattle/og-de.jpg",
    alt: "Diagramm: Eine Futterküche mit Silos und Lagerboxen versorgt einen Fütterungsroboter, der Rationen wiegt, mischt und am Futtertisch vorlegt; Wägezellen, Füllstandssensoren und Roboterstatus melden an eine App mit Alarmen",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/automatic-feeding-systems-cattle/og-de.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "de",
  route: "blog/automatic-feeding-systems-cattle",
  headline: "Automatische Fütterungssysteme für Rinder: Futteranschieber, Fütterungsroboter und was überwacht werden sollte",
  description: metadata.description ?? "",
  image: "/blog/automatic-feeding-systems-cattle/og-de.jpg",
});

export default function BlogArticleAutomaticFeedingSystemsDe() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="de" items={[{ label: "Blog", href: "/de/blog" }, { label: "Automatische Fütterung" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering-Notizen</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Automatische Fütterungssysteme für Rinder: Futteranschieber, Fütterungsroboter und was überwacht werden sollte
        </h1>
        <ArticleDate route="blog/automatic-feeding-systems-cattle" locale="de" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Das Füttern gehört zu den zeitaufwendigsten täglichen Arbeiten im Rinderbetrieb. <strong>Automatische Fütterungssysteme</strong> übernehmen einen Teil davon oder alles: Futter an den Fressgang anschieben, Rationen mischen und sie in kleinen Portionen rund um die Uhr vorlegen. Dieser Leitfaden erklärt die Stufen der Automatisierung, was sie laut Forschung einsparen und welche <Link href="/de/smart-feeding" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">Sensorik und Überwachung</Link> ein System ohne Aufsicht zuverlässig macht.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Drei Stufen der Automatisierung
          </h2>

          <p>
            Automatische Fütterung ist kein einzelnes Produkt. Die meisten Betriebe gehen sie in Stufen an, und jede Stufe lässt sich einzeln anschaffen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            1. Automatische Futteranschieber
          </h3>

          <p>
            Ein kleiner Roboter fährt den Futtertisch entlang und schiebt das Futter Tag und Nacht an den Fressgang zurück. Die Kühe erreichen die Ration jederzeit, ohne dass jemand auf den Schlepper steigt. Manche neueren Anschieber lockern und durchmischen das Futter dabei zusätzlich. Das ist der günstigste Einstieg und braucht meist nur Leitstreifen oder eine eingelernte Route.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            2. Automatische Futtervorlage
          </h3>

          <p>
            Ein schienengeführter oder selbstfahrender Wagen legt eine Ration vor, die noch ein- oder zweimal täglich von Hand gemischt oder geladen wird. Die Maschine füttert dann jede Gruppe mehrmals täglich in kleineren Portionen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            3. Vollautomatische Fütterungssysteme
          </h3>

          <p>
            Eine <strong>Futterküche</strong> lagert Silage, Heu und Kraftfutter in Boxen und Silos. Ein Kran oder Förderband nimmt die Komponenten auf, ein Roboter wiegt und mischt sie zur Ration für jede Gruppe und legt sie so oft wie programmiert vor. Die tägliche Arbeit beschränkt sich auf das Befüllen der Futterküche.
          </p>

          <figure>
            <Image
              src="/blog/automatic-feeding-systems-cattle/diagram-de.webp"
              alt="Diagramm: Eine Futterküche mit Silos und Lagerboxen versorgt einen Fütterungsroboter, der Rationen wiegt, mischt und am Futtertisch vorlegt; Wägezellen, Füllstandssensoren und Roboterstatus melden an eine App mit Alarmen"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Lagern, wiegen und mischen, vorlegen, anschieben: Jeder Schritt lässt sich automatisieren – und jeder braucht einen Sensor, der meldet, wenn er stoppt.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Was die Automatisierung einspart
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Arbeitszeit.</strong> Eine Umfrage auf 22 niederländischen Milchviehbetrieben mit Melkroboter ergab einen Rückgang des Fütterungsaufwands von 33,2 auf 16,4 Sekunden pro Kuh und Tag – etwa die Hälfte. Die Bayerische Landesanstalt für Landwirtschaft (LfL) schätzt 20–30 % weniger Gesamtarbeitszeit auf Betrieben mit Fütterungsroboter.</li>
            <li><strong>Flexibilität.</strong> Die Fütterung bestimmt nicht mehr den Tagesablauf. Das System läuft auch nachts und am Wochenende.</li>
            <li><strong>Frischeres Futter, öfter.</strong> Kleine Portionen mehrmals täglich halten das Futter am Fressgang frisch und verringern Selektieren und Futterreste.</li>
          </ul>

          <p>
            Mehr ist nicht automatisch besser. Ein dänischer Versuch auf einem Betrieb mit Melkroboter verglich 3 und 10 Anschiebevorgänge pro Tag und fand durch die zusätzlichen Durchgänge keine höhere Fressaktivität und keine höhere Milchleistung. Stellen Sie die Häufigkeit auf Herde und Stall ein – und messen Sie nach.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Was in einem automatischen Fütterungssystem überwacht werden sollte
          </h2>

          <p>
            Ein System ohne Aufsicht ist nur so gut wie seine Fähigkeit, Probleme zu melden. Diese Messwerte zählen:
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Füllstände von Silos und Boxen</strong> – damit nachgefüllt wird, bevor eine Komponente ausgeht und sich die Ration unbemerkt ändert.</li>
            <li><strong>Wägezellen an Mischer oder Wagen</strong> – das tatsächliche Gewicht jeder Komponente und jeder vorgelegten Ration, nicht nur das programmierte.</li>
            <li><strong>Roboterstatus und Störungen</strong> – blockiert, festgefahren, Akku leer oder von der Route abgekommen.</li>
            <li><strong>Futterreste am Fressgang</strong> – optische oder Füllstandsmessung zeigt, ob die Gruppen fressen, was sie bekommen.</li>
            <li><strong>Strom- und Motorstörungen</strong> – Schnecken, Förderbänder und Krane, die stehen bleiben oder überlasten.</li>
          </ul>

          <p>
            Fütterungsdaten werden neben Tierdaten deutlich wertvoller. Ein Rückgang der Futteraufnahme in einer Gruppe zusammen mit geringerem Wiederkauen aus <Link href="/de/blog/cattle-health-monitoring-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Gesundheitssensoren</Link> ist ein Frühwarnzeichen, das leicht untergeht, wenn beides in getrennten Systemen liegt.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Bevor Sie investieren
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Messen Sie, wie viele Stunden täglich das Füttern heute dauert – inklusive Mischen, Vorlegen und Anschieben.</li>
            <li>Beginnen Sie mit dem Schritt, der am meisten Zeit spart – oft ein Futteranschieber.</li>
            <li>Prüfen Sie den Stall: Breite des Futtertischs, Gefälle, Tore und Platz für eine Futterküche.</li>
            <li>Planen Sie zuerst die Alarme: Wer wird wie informiert, wenn ein Silo leer wird oder der Roboter stoppt?</li>
            <li>Fragen Sie, wie sich die Daten exportieren oder mit Ihrer Herdenmanagement-Software verbinden lassen.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Häufige Fragen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Was ist ein automatisches Fütterungssystem für Rinder?
          </h3>
          <p>
            Ein System, das die tägliche Fütterungsarbeit ganz oder teilweise übernimmt: Futter anschieben, Rationen mischen und sie jeder Gruppe in kleinen Portionen rund um die Uhr vorlegen – mit wenig oder ohne Handarbeit.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Wie viel Arbeitszeit spart die automatische Fütterung?
          </h3>
          <p>
            Eine Umfrage auf niederländischen Milchviehbetrieben ergab etwa eine Halbierung des Fütterungsaufwands, von 33,2 auf 16,4 Sekunden pro Kuh und Tag. Die LfL Bayern schätzt 20–30 % weniger Gesamtarbeitszeit auf Betrieben mit Fütterungsroboter.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Steigert häufigeres Füttern die Milchleistung?
          </h3>
          <p>
            Nicht automatisch. Ein dänischer Versuch fand bei 10 statt 3 täglichen Anschiebevorgängen weder mehr Fressaktivität noch mehr Milch. Die Häufigkeit sollte auf Herde, Ration und Stall abgestimmt werden.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Welche Sensoren braucht ein automatisches Fütterungssystem?
          </h3>
          <p>
            Mindestens Füllstandssensoren an Silos und Boxen, Wägezellen, Roboterstatus- und Störmeldungen sowie Stromüberwachung. Die Messung der Futterreste am Fressgang zeigt zusätzlich, was jede Gruppe tatsächlich frisst.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Sie entwickeln Sensoren, Steuerungen oder Überwachung für Fütterungstechnik?{" "}
          <Link href="/de/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Kontaktieren Sie uns</Link> – siehe auch{" "}
          <ArticleServiceLink locale="de" href="/de/smart-feeding" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Smarte Fütterung</ArticleServiceLink> und <ArticleServiceLink locale="de" href="/de/farm-automation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Hofautomatisierung</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Sie planen ein Projekt zur Fütterungsautomatisierung?"
        description="Erzählen Sie uns von Herde, Stall und Fütterungsablauf – wir helfen bei Sensoren, Steuerungen und Alarmen, die das System am Laufen halten."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Hofautomatisierung"
        secondaryHref="/de/farm-automation"
        secondaryLocale="de"
      />
    </>
  );
}
