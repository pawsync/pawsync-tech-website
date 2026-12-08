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
  title: "Systèmes d'alimentation automatique pour bovins : guide | PawSync",
  description:
    "Comment fonctionnent les systèmes d'alimentation automatique pour vaches laitières et bovins viande, du repousse-fourrage à la cuisine d'alimentation et au robot, ce qu'ils font gagner en travail, et les capteurs qui les rendent fiables.",
  alternates: buildAlternates("fr", "blog/automatic-feeding-systems-cattle"),
  openGraph: buildOpenGraph("fr", "blog/automatic-feeding-systems-cattle", {
    url: "/blog/automatic-feeding-systems-cattle/og-fr.jpg",
    alt: "Schéma : une cuisine d'alimentation avec silos et cases alimente un robot qui pèse, mélange et distribue les rations au cornadis, tandis que pesons, capteurs de niveau et état du robot remontent à une application avec alertes",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/automatic-feeding-systems-cattle/og-fr.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "fr",
  route: "blog/automatic-feeding-systems-cattle",
  headline: "Alimentation automatique des bovins : repousse-fourrage, robots d'alimentation et ce qu'il faut surveiller",
  description: metadata.description ?? "",
  image: "/blog/automatic-feeding-systems-cattle/og-fr.jpg",
});

export default function BlogArticleAutomaticFeedingSystemsFr() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="fr" items={[{ label: "Blog", href: "/fr/blog" }, { label: "Alimentation automatique" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Notes d&apos;ingénierie</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Alimentation automatique des bovins : repousse-fourrage, robots d&apos;alimentation et ce qu&apos;il faut surveiller
        </h1>
        <ArticleDate route="blog/automatic-feeding-systems-cattle" locale="fr" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          L&apos;alimentation est l&apos;une des tâches quotidiennes les plus chronophages d&apos;un élevage bovin. <strong>Les systèmes d&apos;alimentation automatique</strong> en prennent une partie ou la totalité : repousser le fourrage vers le cornadis, mélanger les rations et les distribuer en petites portions à toute heure. Ce guide présente les niveaux d&apos;automatisation, ce que la recherche dit des gains, et les <Link href="/fr/smart-feeding" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">capteurs et la surveillance</Link> qui permettent à un système de tourner sans personne.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Trois niveaux d&apos;automatisation
          </h2>

          <p>
            L&apos;alimentation automatique n&apos;est pas un produit unique. La plupart des élevages y viennent par étapes, et chaque étape peut s&apos;acheter séparément.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            1. Les repousse-fourrage automatiques
          </h3>

          <p>
            Un petit robot circule dans le couloir d&apos;alimentation et repousse le fourrage vers le cornadis, jour et nuit. Les vaches atteignent la ration à tout moment, sans que personne ne monte sur le tracteur. Certains modèles récents aèrent et remélangent aussi le fourrage en passant. C&apos;est le point d&apos;entrée le moins cher, qui demande en général seulement des bandes de guidage ou un trajet enregistré.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            2. La distribution automatique
          </h3>

          <p>
            Un wagon sur rail ou autonome distribue une ration encore mélangée ou chargée à la main une ou deux fois par jour. La machine nourrit ensuite chaque lot plusieurs fois par jour, en portions plus petites.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            3. Les systèmes entièrement automatiques
          </h3>

          <p>
            Une <strong>cuisine d&apos;alimentation</strong> stocke ensilage, foin et concentrés dans des cases et des silos. Une griffe ou un convoyeur prélève les composants, un robot les pèse et les mélange en ration pour chaque lot, puis les distribue au cornadis aussi souvent que programmé. Le travail quotidien se résume à remplir la cuisine.
          </p>

          <figure>
            <Image
              src="/blog/automatic-feeding-systems-cattle/diagram-fr.webp"
              alt="Schéma : une cuisine d'alimentation avec silos et cases alimente un robot qui pèse, mélange et distribue les rations au cornadis, tandis que pesons, capteurs de niveau et état du robot remontent à une application avec alertes"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Stocker, peser et mélanger, distribuer, repousser : chaque étape s&apos;automatise, et chacune a besoin d&apos;un capteur qui signale quand elle s&apos;arrête.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ce que l&apos;automatisation fait gagner
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Du temps de travail.</strong> Une enquête menée sur 22 élevages laitiers néerlandais équipés de robots de traite a montré que le temps consacré à l&apos;alimentation passait de 33,2 à 16,4 secondes par vache et par jour avec l&apos;alimentation automatique, soit environ la moitié. Les chercheurs de l&apos;institut bavarois de recherche agricole (LfL) estiment à 20–30 % la baisse du temps de travail total dans les élevages équipés d&apos;un robot d&apos;alimentation.</li>
            <li><strong>De la souplesse.</strong> L&apos;alimentation ne dicte plus la journée. Le système tourne la nuit et le week-end.</li>
            <li><strong>Une ration plus fraîche, plus souvent.</strong> De petites portions plusieurs fois par jour gardent le fourrage frais au cornadis et limitent le tri et le gaspillage.</li>
          </ul>

          <p>
            Plus n&apos;est pas toujours mieux. Un essai danois dans un élevage en traite robotisée a comparé 3 et 10 passages de repousse par jour, sans hausse de l&apos;activité alimentaire ni de la production laitière avec les passages supplémentaires. Réglez la fréquence selon votre troupeau et votre bâtiment, puis mesurez.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Que surveiller dans un système d&apos;alimentation automatique
          </h2>

          <p>
            Un système sans surveillance ne vaut que par sa capacité à signaler un problème. Voici les mesures qui comptent :
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Niveau des silos et des cases</strong> : pour remplir avant qu&apos;un composant ne manque et que la ration ne change sans que personne s&apos;en aperçoive.</li>
            <li><strong>Pesons sur la mélangeuse ou le wagon</strong> : le poids réel de chaque composant et de chaque ration distribuée, pas seulement le poids programmé.</li>
            <li><strong>État et pannes du robot</strong> : bloqué, coincé, batterie faible ou sorti de son trajet.</li>
            <li><strong>Refus au cornadis</strong> : une mesure optique ou de niveau montre si les lots mangent ce qu&apos;on leur donne.</li>
            <li><strong>Défauts électriques et moteurs</strong> : vis, convoyeurs et griffes qui s&apos;arrêtent ou surchauffent.</li>
          </ul>

          <p>
            Les données d&apos;alimentation prennent toute leur valeur à côté des données animales. Une baisse d&apos;ingestion dans un lot, combinée à une rumination plus faible mesurée par des <Link href="/fr/blog/cattle-health-monitoring-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">capteurs de santé</Link>, est un signal précoce facile à manquer quand les deux restent dans des systèmes séparés.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Avant d&apos;investir
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Mesurez combien d&apos;heures par jour prend l&apos;alimentation aujourd&apos;hui, mélange, distribution et repousse compris.</li>
            <li>Commencez par l&apos;étape qui fait gagner le plus de temps, souvent un repousse-fourrage.</li>
            <li>Vérifiez le bâtiment : largeur des couloirs, pentes, portes et place pour une cuisine d&apos;alimentation.</li>
            <li>Prévoyez d&apos;abord les alarmes : qui est prévenu, et comment, quand un silo est bas ou que le robot s&apos;arrête.</li>
            <li>Demandez comment exporter les données ou les relier à votre logiciel d&apos;élevage.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Questions fréquentes
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Qu&apos;est-ce qu&apos;un système d&apos;alimentation automatique pour bovins ?
          </h3>
          <p>
            Un système qui prend en charge tout ou partie du travail d&apos;alimentation quotidien : repousser le fourrage, mélanger les rations et les distribuer à chaque lot en petites portions à toute heure, avec peu ou pas de manutention.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Combien de temps de travail l&apos;alimentation automatique fait-elle gagner ?
          </h3>
          <p>
            Une enquête sur des élevages laitiers néerlandais a montré un temps d&apos;alimentation environ divisé par deux, de 33,2 à 16,4 secondes par vache et par jour. Des chercheurs bavarois estiment à 20–30 % la baisse du temps de travail total avec un robot d&apos;alimentation.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Nourrir plus souvent augmente-t-il la production laitière ?
          </h3>
          <p>
            Pas automatiquement. Un essai danois n&apos;a trouvé aucun gain d&apos;activité alimentaire ni de lait avec 10 passages de repousse par jour au lieu de 3. La fréquence doit être adaptée au troupeau, à la ration et au bâtiment.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            De quels capteurs un système d&apos;alimentation automatique a-t-il besoin ?
          </h3>
          <p>
            Au minimum : capteurs de niveau des silos et des cases, pesons, alarmes d&apos;état et de panne du robot, et surveillance électrique. La mesure des refus au cornadis indique en plus ce que chaque lot mange réellement.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Vous développez des capteurs, automates ou systèmes de surveillance pour le matériel d&apos;alimentation ?{" "}
          <Link href="/fr/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Contactez-nous</Link> – voir aussi{" "}
          <ArticleServiceLink locale="fr" href="/fr/smart-feeding" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Alimentation intelligente</ArticleServiceLink> et <ArticleServiceLink locale="fr" href="/fr/farm-automation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Automatisation agricole</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Vous préparez un projet d'alimentation automatique ?"
        description="Parlez-nous de votre troupeau, de votre bâtiment et de votre routine d'alimentation : nous vous aidons à choisir capteurs, automates et alarmes."
        primaryLabel="Démarrer votre projet"
        primaryHref="/fr/contact"
        secondaryLabel="Automatisation agricole"
        secondaryHref="/fr/farm-automation"
        secondaryLocale="fr"
      />
    </>
  );
}
