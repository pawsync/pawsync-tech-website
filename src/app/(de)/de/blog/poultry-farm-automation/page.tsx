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
  title: "Automatisierung im Geflügelstall: Steuerung, Lüftung & Sensoren | PawSync",
  description:
    "Praxisleitfaden zur Automatisierung im Geflügelstall: was ein Stallcomputer steuert, wie die Lüftung von Mindest- zu Tunnellüftung wechselt, Lichtprogramme, Fütterungs- und Tränkelinien und die Sensorik dahinter.",
  alternates: buildAlternates("de", "blog/poultry-farm-automation"),
  openGraph: buildOpenGraph("de", "blog/poultry-farm-automation", {
    url: "/blog/poultry-farm-automation/og-de.jpg",
    alt: "Diagramm: Temperatur, Luftfeuchte, Unterdruck, Futtergewicht und Wasserzähler melden an einen Stallcomputer, der Lüfter und Zuluft, Heizung und Kühlung, Licht sowie Futter- und Tränkelinien steuert und den Landwirt alarmiert",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/poultry-farm-automation/og-de.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "de",
  route: "blog/poultry-farm-automation",
  headline: "Automatisierung im Geflügelstall: Wie Stallcomputer Lüftung, Licht, Futter und Wasser steuern",
  description: metadata.description ?? "",
  image: "/blog/poultry-farm-automation/og-de.jpg",
});

export default function BlogArticlePoultryFarmAutomationDe() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="de" items={[{ label: "Blog", href: "/de/blog" }, { label: "Automatisierung im Geflügelstall" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Engineering-Notizen</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Automatisierung im Geflügelstall: Wie Stallcomputer Lüftung, Licht, Futter und Wasser steuern
        </h1>
        <ArticleDate route="blog/poultry-farm-automation" locale="de" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Ein moderner Geflügelstall wird von einem Stallcomputer gesteuert, nicht von Hand. Lüfter, Zuluftklappen, Heizungen, Kühlpads, Licht, Fütterungs- und Tränkelinien reagieren auf Sensorwerte und auf Programme, die nach dem Alter der Herde eingestellt sind. Dieser Leitfaden erklärt, was <strong>Automatisierung im Geflügelstall</strong> umfasst, wie die Systeme zusammenarbeiten und worauf Sie achten sollten – aufbauend auf unserer Arbeit zur <Link href="/de/poultry-farming" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">Geflügelstallüberwachung</Link>.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Was ein Stallcomputer steuert
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Lüftung</strong> – Abluftventilatoren, Zuluftklappen, Curtains und Tunnelöffnungen.</li>
            <li><strong>Heizung und Kühlung</strong> – Heizer und Brutstrahler für Küken, Verdunstungskühlung (Cooling-Pads) bei Hitze.</li>
            <li><strong>Licht</strong> – Licht- und Dunkelphasen nach Alter, mit Dimmung, die Sonnenauf- und -untergang nachbildet.</li>
            <li><strong>Futter und Wasser</strong> – Fütterungslinien und Silowaagen, Tränkelinien und Wasserzähler.</li>
            <li><strong>Protokolle und Alarme</strong> – tägliche Aufzeichnung von Temperatur, Futter und Wasser und Alarme bei Grenzwertüberschreitung.</li>
          </ul>

          <p>
            Die Aufgabe des Stallcomputers ist Gleichmäßigkeit. Er arbeitet rund um die Uhr und reagiert auf Veränderungen schneller, als ein Mensch durch den Stall gehen kann.
          </p>

          <figure>
            <Image
              src="/blog/poultry-farm-automation/diagram-de.webp"
              alt="Diagramm: Temperatur, Luftfeuchte, Unterdruck, Futtergewicht und Wasserzähler melden an einen Stallcomputer, der Lüfter und Zuluft, Heizung und Kühlung, Licht sowie Futter- und Tränkelinien steuert und den Landwirt alarmiert"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Sensoren melden an einen Stallcomputer; der Stallcomputer steuert den Stall und alarmiert, wenn etwas nicht mehr reagiert.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Lüftung: Mindest-, Übergangs- und Tunnellüftung
          </h2>

          <p>
            Die Lüftung ist das Herzstück der Automatisierung, und sie arbeitet in Stufen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Mindestlüftung
          </h3>

          <p>
            Bei Kälte bringen zeitgesteuerte Ventilatoren gerade so viel Außenluft herein, dass Feuchte und Ammoniak abgeführt werden, ohne die Tiere auszukühlen. Die Beratung der University of Maryland empfiehlt, die relative Luftfeuchte zwischen 50 und 70 % zu halten und die Mindestlüftung zu erhöhen, wenn sie sich 65 % nähert.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Übergangslüftung
          </h3>

          <p>
            Wird es im Stall wärmer, wechselt der Stallcomputer von zeitgesteuerter zu temperaturgesteuerter Lüftung. Unterdruckgeregelte Zuluftklappen und ein Teil der großen Ventilatoren führen Wärme ab, ohne Zugluft auf die Tiere zu bringen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Tunnellüftung
          </h3>

          <p>
            Bei Hitze erzeugen Ventilatoren an einem Ende und Öffnungen am anderen eine hohe Luftgeschwindigkeit entlang des Stalls, die die Tiere durch den Windchill-Effekt kühlt, oft zusammen mit Cooling-Pads. Beratungsfachleute empfehlen, so lange wie möglich in der Mindest- oder Übergangslüftung zu bleiben, bevor auf Tunnel umgeschaltet wird.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Unterdruck: die Kennzahl, die Lüftung funktionieren lässt
          </h2>

          <p>
            Zuluftklappen lenken die Luft nur richtig, wenn der Stall dicht ist. Die Beratung der Mississippi State University nennt als Zielwert beim Unterdrucktest mindestens etwa 32–37 Pa für Ställe mit Curtains und etwa 50–55 Pa für Ställe mit festen Seitenwänden. Ein Stall, der das nicht erreicht, verbraucht mehr Energie und kann kein gleichmäßiges Klima halten – egal wie gut der Stallcomputer ist.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Programme folgen der Herde
          </h2>

          <p>
            Stallcomputer senken die Solltemperatur mit zunehmendem Alter der Herde schrittweise, um plötzliche Wechsel zu vermeiden. Lichtprogramme legen die Tageslänge nach Alter fest. Das Programm ist nur so gut wie seine Einstellungen: Eine um wenige Grad falsch eingegebene Solltemperatur zieht die ganze Herde bei dieser falschen Temperatur auf. Gleichen Sie die Einstellungen deshalb mit den Vorgaben Ihres Integrators oder Zuchtunternehmens ab.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Futter- und Wasserdaten: die Frühwarnung vor Augen
          </h2>

          <p>
            Silowaagen und Wasserzähler zeigen, wie viel die Herde täglich frisst und trinkt. Ein plötzlicher Rückgang des Wasserverbrauchs ist oft das erste Zeichen einer verstopften Leitung, eines Gesundheitsproblems oder eines Lüftungsfehlers – häufig bevor sich die Futteraufnahme ändert. Gute Automatisierung stellt diese Werte täglich dar und alarmiert bei ungewöhnlichen Veränderungen.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Auch Automatisierung braucht eine Rückfallebene
          </h2>

          <p>
            Die Beratung der Auburn University warnt, dass auch die besten elektronischen Stallcomputer früher oder später ausfallen. Planen Sie dafür: ein Notthermostat oder eine zweite Steuerung für kritische Lüfter und Notöffnungen, ein Notstromaggregat und eine unabhängige <Link href="/de/blog/poultry-house-alarm-systems" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Alarmanlage</Link>, die Menschen anruft, wenn Strom, Lüftung oder der Stallcomputer selbst ausfallen.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Bestehende Ställe nachrüsten
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Beginnen Sie mit der Sensorik: Funk-Temperatur- und Feuchtesensoren in Tierhöhe, ein Unterdrucksensor und ein Wasserzähler pro Stall.</li>
            <li>Prüfen Sie die Dichtheit des Stalls, bevor Sie das Lüftungsprogramm einstellen.</li>
            <li>Erneuern Sie den Stallcomputer oder ergänzen Sie eine zweite Steuerung als Rückfallebene für die kritischen Stufen.</li>
            <li>Binden Sie Silowaagen und Wasserzähler an, damit der Verbrauch täglich protokolliert wird.</li>
            <li>Richten Sie Alarme und eine Alarmkette ein, bevor Sie sich auf den Fernzugriff verlassen.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Häufige Fragen
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Was umfasst die Automatisierung im Geflügelstall?
          </h3>
          <p>
            Typischerweise Lüftung (Ventilatoren, Zuluftklappen, Curtains, Tunnelöffnungen), Heizung und Verdunstungskühlung, Lichtprogramme, Fütterungslinien und Silowaagen, Tränkelinien und Wasserzähler – gesteuert von einem Stallcomputer, der Daten aufzeichnet und alarmiert.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Was ist der Unterschied zwischen Mindest- und Tunnellüftung?
          </h3>
          <p>
            Die Mindestlüftung lässt bei Kälte Ventilatoren zeitgesteuert laufen, um Feuchte und Ammoniak abzuführen, ohne die Tiere auszukühlen. Die Tunnellüftung erzeugt mit Ventilatoren an einem Stallende eine hohe Luftgeschwindigkeit, die die Tiere bei Hitze kühlt. Die Übergangslüftung liegt dazwischen.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Warum ist der Unterdruck im Geflügelstall so wichtig?
          </h3>
          <p>
            Der Unterdruck bestimmt, wie schnell die Luft durch die Zuluftklappen einströmt und wohin sie strömt. Ist der Stall undicht, erreicht der Stallcomputer den Sollunterdruck nicht, Frischluft kommt an den falschen Stellen herein und der Energieverbrauch steigt.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Lassen sich ältere Geflügelställe automatisieren?
          </h3>
          <p>
            Ja. Funksensoren, ein moderner Stallcomputer, Wasserzähler und Silowaagen lassen sich ohne Umbau nachrüsten. Wird der Stall vorher geprüft und abgedichtet, wirkt die neue Automatisierung deutlich besser.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Sie entwickeln Steuerungen, Sensoren oder Überwachung für Geflügelställe?{" "}
          <Link href="/de/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Kontaktieren Sie uns</Link> – siehe auch{" "}
          <ArticleServiceLink locale="de" href="/de/poultry-farming" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Geflügelstallüberwachung</ArticleServiceLink> und <ArticleServiceLink locale="de" href="/de/farm-automation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Hofautomatisierung</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Sie planen ein Projekt zur Stallautomatisierung?"
        description="Erzählen Sie uns von Ihren Ställen und was Sie automatisieren möchten – wir helfen bei Sensoren, Steuerungen und Alarmen."
        primaryLabel="Projekt starten"
        primaryHref="/de/contact"
        secondaryLabel="Geflügelstallüberwachung"
        secondaryHref="/de/poultry-farming"
        secondaryLocale="de"
      />
    </>
  );
}
