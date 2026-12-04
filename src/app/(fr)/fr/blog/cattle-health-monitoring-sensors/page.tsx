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
  title: "Surveillance de la santé des bovins : chaleurs, vêlage & maladie | PawSync",
  description:
    "Comment les capteurs de santé des bovins utilisent l'activité, la rumination et le temps de couchage pour signaler les chaleurs, les vêlages et les maladies débutantes, et comment juger la fiabilité des alertes.",
  alternates: buildAlternates("fr", "blog/cattle-health-monitoring-sensors"),
  openGraph: buildOpenGraph("fr", "blog/cattle-health-monitoring-sensors", {
    url: "/blog/cattle-health-monitoring-sensors/og-fr.jpg",
    alt: "Schéma : un capteur sur collier ou boucle mesure l'activité, la rumination et le temps de couchage ; le micrologiciel compare chaque vache à sa propre référence et envoie des alertes chaleurs, vêlage et santé",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/cattle-health-monitoring-sensors/og-fr.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "fr",
  route: "blog/cattle-health-monitoring-sensors",
  headline: "Surveillance de la santé des bovins : comment les capteurs détectent tôt chaleurs, vêlages et maladies",
  description: metadata.description ?? "",
  image: "/blog/cattle-health-monitoring-sensors/og-fr.jpg",
});

export default function BlogArticleCattleHealthMonitoringFr() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="fr" items={[{ label: "Blog", href: "/fr/blog" }, { label: "Santé des bovins" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Notes d&apos;ingénierie</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Surveillance de la santé des bovins : comment les capteurs détectent tôt chaleurs, vêlages et maladies
        </h1>
        <ArticleDate route="blog/cattle-health-monitoring-sensors" locale="fr" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Un <Link href="/fr/animal-health-monitoring" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">système de suivi de la santé animale</Link> ne pose pas de diagnostic. Ce qu&apos;il fait bien, c&apos;est remarquer quand le comportement d&apos;un animal change, souvent avant qu&apos;on ne voie quoi que ce soit à l&apos;œil nu. Ce guide explique ce que mesurent les capteurs, quels événements ils détectent et comment distinguer un système utile d&apos;un système qui crie au loup.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ce que mesurent les capteurs
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Activité
          </h3>

          <p>
            Un accéléromètre trois axes sur un collier, une boucle ou au pied compte les mouvements. L&apos;usage classique est la détection des chaleurs : une vache en chaleur bouge nettement plus. La détection des chaleurs par l&apos;activité remonte aux podomètres des années 1970 et c&apos;est aujourd&apos;hui l&apos;application la plus aboutie.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Rumination
          </h3>

          <p>
            Les capteurs de collier ou de boucle estiment le temps de rumination à partir des mouvements de la mâchoire et de la tête, ou du son sur certains colliers. Une vache en bonne santé rumine de nombreuses heures par jour, et une forte baisse est l&apos;un des tout premiers signes d&apos;un problème. Des travaux de vulgarisation universitaire associent une rumination réduite autour du vêlage à des affections comme la métrite, et les variations de rumination sont aussi liées à la cétose et au déplacement de caillette chez les vaches en transition.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Temps de couchage et posture
          </h3>

          <p>
            Les capteurs fixés à la patte mesurent directement les périodes couchées et debout. Les changements de comportement de couchage sont associés aux boiteries, au stress thermique et à l&apos;approche du vêlage.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Température
          </h3>

          <p>
            Certains systèmes estiment la température via une boucle ou un bolus ruminal. L&apos;abreuvement et l&apos;ambiance influencent les mesures : la température fonctionne donc mieux combinée au comportement que seule.
          </p>

          <figure>
            <Image
              src="/blog/cattle-health-monitoring-sensors/diagram-fr.webp"
              alt="Schéma : un capteur sur collier ou boucle mesure l'activité, la rumination et le temps de couchage ; le micrologiciel compare chaque vache à sa propre référence et envoie des alertes chaleurs, vêlage et santé"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Les capteurs enregistrent le comportement ; la valeur vient de la comparaison de chaque animal avec sa propre normale.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Quels événements peut-on détecter ?
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Chaleurs</strong> : hausse de l&apos;activité et baisse de la rumination. C&apos;est l&apos;usage le mieux démontré et la principale raison d&apos;achat.</li>
            <li><strong>Vêlage</strong> : une revue systématique de la recherche sur la détection du vêlage cite les variations de durée de rumination et de périodes de couchage parmi les signes détectables les plus fiables, et montre que combiner plusieurs indicateurs donne de meilleurs résultats qu&apos;un seul.</li>
            <li><strong>Maladie débutante</strong> : baisse de la rumination et de l&apos;activité par rapport à la normale de la vache, souvent un jour ou plus avant les signes visibles.</li>
            <li><strong>Stress thermique</strong> : variations de rumination et d&apos;activité à l&apos;échelle du troupeau par temps chaud, surtout combinées à des <Link href="/fr/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">capteurs d&apos;ambiance</Link> dans le bâtiment.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Pourquoi la référence individuelle compte plus qu&apos;un seuil fixe
          </h2>

          <p>
            Chaque vache est différente : la rumination normale de l&apos;une peut être un signal d&apos;alerte chez une autre. Les bons systèmes apprennent pendant plusieurs jours le profil de chaque animal et alertent sur les <em>écarts</em> à ce profil, plutôt que sur un chiffre unique pour tout le troupeau. Les conseillers recommandent aussi d&apos;ajuster les seuils au troupeau : un troupeau en bâtiment proche de la salle de traite ne se comporte pas comme un troupeau au pâturage.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Comment juger la fiabilité des alertes
          </h2>

          <p>
            Tout système d&apos;alerte commet deux types d&apos;erreurs : les événements manqués (faux négatifs) et les alertes sans suite (faux positifs). Demandez les deux chiffres aux fournisseurs, mesurés par rapport à une référence comme le diagnostic vétérinaire ou le vêlage confirmé, et demandez si la validation était indépendante. Trop de fausses alertes et plus personne ne les regarde ; trop peu et de vrais cas passent inaperçus.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Lait et allaitant
          </h2>

          <p>
            La plupart des systèmes validés ont été conçus pour les vaches laitières, logées en bâtiment ou passant deux fois par jour en salle de traite, où les données se collectent à courte distance. En élevage allaitant au pâturage, le capteur doit aussi transmettre les données à travers de grandes parcelles, ce qui oriente vers les boucles, les réseaux basse consommation comme LoRaWAN ou le satellite, et des messages moins nombreux mais plus parlants. Notre <Link href="/fr/blog/livestock-monitoring-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">guide des capteurs pour le bétail</Link> traite de la connectivité.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Pour bien démarrer
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Choisissez d&apos;abord un problème à résoudre, en général les chaleurs ou le vêlage.</li>
            <li>Décidez où les données seront lues : en salle de traite, au bâtiment ou au pâturage.</li>
            <li>Demandez des résultats de validation indépendants pour cet usage précis.</li>
            <li>Convenez avec votre vétérinaire de la façon de réagir aux alertes.</li>
            <li>Analysez les fausses alertes après les premiers mois et ajustez les seuils.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Questions fréquentes
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Les capteurs peuvent-ils remplacer le vétérinaire ?
          </h3>
          <p>
            Non. Les capteurs signalent les animaux dont le comportement a changé, pour qu&apos;une personne, et si besoin le vétérinaire, les examine plus tôt. Le diagnostic et la décision de traitement restent humains.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Combien de temps à l&apos;avance un système de suivi détecte-t-il une maladie ?
          </h3>
          <p>
            Cela dépend de l&apos;affection et du système, mais les baisses de rumination et d&apos;activité apparaissent souvent avant que les signes cliniques ne soient visibles.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Les colliers de santé fonctionnent-ils pour les vaches allaitantes au pâturage ?
          </h3>
          <p>
            Oui, mais les données doivent aller plus loin. Les systèmes pour le pâturage reposent généralement sur des boucles ou des colliers qui émettent via LoRaWAN, le réseau cellulaire ou le satellite, et envoient des données résumées plutôt que brutes pour préserver la batterie.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Qu&apos;est-ce que le suivi de la rumination ?
          </h3>
          <p>
            Une estimation du temps que chaque vache passe à ruminer chaque jour, à partir d&apos;un capteur sur collier ou boucle. Comme une vache en bonne santé rumine de nombreuses heures par jour, une baisse soudaine est un signal précoce de maladie, de vêlage ou de stress.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Vous développez du matériel de suivi de santé pour les bovins ou une autre espèce ?{" "}
          <Link href="/fr/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Contactez-nous</Link> – voir aussi{" "}
          <ArticleServiceLink locale="fr" href="/fr/animal-health-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Surveillance de la santé animale</ArticleServiceLink> et <ArticleServiceLink locale="fr" href="/fr/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Surveillance du bétail</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Vous préparez un projet de suivi de santé ?"
        description="Dites-nous quels animaux et quels problèmes vous voulez détecter tôt : nous vous aidons à choisir capteurs, transmission des données et logique d'alerte."
        primaryLabel="Démarrer votre projet"
        primaryHref="/fr/contact"
        secondaryLabel="Santé animale"
        secondaryHref="/fr/animal-health-monitoring"
        secondaryLocale="fr"
      />
    </>
  );
}
