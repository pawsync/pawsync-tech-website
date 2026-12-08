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
  title: "Automatisation en élevage avicole : régulation, ventilation & capteurs | PawSync",
  description:
    "Guide pratique de l'automatisation en élevage avicole : ce que pilote un régulateur d'ambiance, le passage de la ventilation minimale au mode tunnel, les programmes d'éclairage, les lignes d'aliment et d'eau, et les capteurs associés.",
  alternates: buildAlternates("fr", "blog/poultry-farm-automation"),
  openGraph: buildOpenGraph("fr", "blog/poultry-farm-automation", {
    url: "/blog/poultry-farm-automation/og-fr.jpg",
    alt: "Schéma : température, humidité, dépression, poids d'aliment et compteur d'eau alimentent un régulateur de bâtiment avicole, qui pilote ventilateurs et entrées d'air, chauffage et refroidissement, éclairage, lignes d'aliment et d'eau, avec alarmes vers l'éleveur",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/poultry-farm-automation/og-fr.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "fr",
  route: "blog/poultry-farm-automation",
  headline: "Automatisation en élevage avicole : comment le régulateur pilote ventilation, éclairage, aliment et eau",
  description: metadata.description ?? "",
  image: "/blog/poultry-farm-automation/og-fr.jpg",
});

export default function BlogArticlePoultryFarmAutomationFr() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="fr" items={[{ label: "Blog", href: "/fr/blog" }, { label: "Automatisation avicole" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Notes d&apos;ingénierie</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Automatisation en élevage avicole : comment le régulateur pilote ventilation, éclairage, aliment et eau
        </h1>
        <ArticleDate route="blog/poultry-farm-automation" locale="fr" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Un bâtiment avicole moderne est piloté par un régulateur, pas à la main. Ventilateurs, entrées d&apos;air, chauffages, pads de refroidissement, éclairage, lignes d&apos;aliment et abreuvoirs réagissent aux mesures des capteurs et à des programmes réglés selon l&apos;âge du lot. Ce guide explique ce que couvre <strong>l&apos;automatisation en élevage avicole</strong>, comment les systèmes fonctionnent ensemble et ce qu&apos;il faut vérifier, dans le prolongement de notre travail sur la <Link href="/fr/poultry-farming" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">surveillance avicole</Link>.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ce que pilote un régulateur de bâtiment avicole
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>La ventilation</strong> : extracteurs, entrées d&apos;air, rideaux et trappes tunnel.</li>
            <li><strong>Le chauffage et le refroidissement</strong> : radiants et générateurs pour les poussins, pads de refroidissement par évaporation en été.</li>
            <li><strong>L&apos;éclairage</strong> : périodes de lumière et d&apos;obscurité selon l&apos;âge, avec une variation qui simule lever et coucher du soleil.</li>
            <li><strong>L&apos;aliment et l&apos;eau</strong> : lignes d&apos;aliment et pesée des silos, lignes de pipettes et compteurs d&apos;eau.</li>
            <li><strong>Les enregistrements et alarmes</strong> : relevés quotidiens de température, d&apos;aliment et d&apos;eau, et alarmes en cas de dépassement.</li>
          </ul>

          <p>
            Le rôle du régulateur, c&apos;est la régularité. Il fonctionne 24 heures sur 24 et s&apos;adapte à des conditions qui changent plus vite qu&apos;une personne ne fait le tour du bâtiment.
          </p>

          <figure>
            <Image
              src="/blog/poultry-farm-automation/diagram-fr.webp"
              alt="Schéma : température, humidité, dépression, poids d'aliment et compteur d'eau alimentent un régulateur de bâtiment avicole, qui pilote ventilateurs et entrées d'air, chauffage et refroidissement, éclairage, lignes d'aliment et d'eau, avec alarmes vers l'éleveur"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Les capteurs alimentent un régulateur ; le régulateur pilote le bâtiment et déclenche une alarme quand un équipement ne répond plus.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ventilation : minimale, de transition et tunnel
          </h2>

          <p>
            La ventilation est le cœur de l&apos;automatisation, et elle fonctionne par étapes.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Ventilation minimale
          </h3>

          <p>
            Par temps froid, des ventilateurs pilotés par minuterie font entrer juste assez d&apos;air extérieur pour évacuer l&apos;humidité et l&apos;ammoniac sans refroidir les animaux. Le service de vulgarisation de l&apos;université du Maryland recommande de maintenir l&apos;humidité relative entre 50 et 70 %, et d&apos;augmenter la ventilation minimale quand elle approche 65 %.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Ventilation de transition
          </h3>

          <p>
            Quand le bâtiment se réchauffe, le régulateur passe d&apos;une ventilation pilotée par minuterie à une ventilation pilotée par la température. Les entrées d&apos;air régulées par la dépression et une partie des gros extracteurs évacuent la chaleur sans courant d&apos;air sur les animaux.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Ventilation tunnel
          </h3>

          <p>
            Par forte chaleur, les ventilateurs à une extrémité et les ouvertures à l&apos;autre créent une vitesse d&apos;air élevée le long du bâtiment, qui rafraîchit les animaux par effet de vent, souvent avec des pads. Les spécialistes recommandent de rester en ventilation minimale ou de transition aussi longtemps que possible avant de passer en tunnel.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            La dépression : le chiffre qui fait fonctionner la ventilation
          </h2>

          <p>
            Les entrées d&apos;air ne dirigent bien l&apos;air que si le bâtiment est étanche. Le service de vulgarisation de l&apos;université d&apos;État du Mississippi donne comme objectif au test de dépression au moins environ 32–37 Pa pour les bâtiments à rideaux et environ 50–55 Pa pour les bâtiments à parois pleines. Un bâtiment qui n&apos;y parvient pas consomme plus d&apos;énergie et ne peut pas maintenir une ambiance homogène, aussi bon que soit le régulateur.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Les programmes suivent le lot
          </h2>

          <p>
            Les régulateurs abaissent la consigne de température pas à pas au fil de l&apos;âge du lot, pour éviter les changements brusques. Les programmes d&apos;éclairage fixent la durée du jour selon l&apos;âge. Un programme ne vaut que par ses réglages : une consigne saisie avec quelques degrés d&apos;erreur élève tout le lot à cette mauvaise température. Vérifiez donc les réglages par rapport au guide de votre organisation de production ou de votre sélectionneur.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Les données d&apos;aliment et d&apos;eau : l&apos;alerte précoce sous les yeux
          </h2>

          <p>
            Les pesons de silos et les compteurs d&apos;eau montrent ce que le lot mange et boit chaque jour. Une baisse soudaine de la consommation d&apos;eau est souvent le premier signe d&apos;une ligne bouchée, d&apos;un problème sanitaire ou d&apos;un défaut de ventilation, souvent avant que la consommation d&apos;aliment ne change. Une bonne automatisation trace ces courbes chaque jour et alerte en cas de variation inhabituelle.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            L&apos;automatisation a quand même besoin d&apos;un secours
          </h2>

          <p>
            Le service de vulgarisation de l&apos;université Auburn prévient que même les meilleurs régulateurs électroniques finissent par tomber en panne. Préparez-vous : un thermostat ou un régulateur de secours pour les ventilateurs et ouvertures critiques, un groupe électrogène, et un <Link href="/fr/blog/poultry-house-alarm-systems" className="font-semibold text-[var(--ts-dark-green)] hover:underline">système d&apos;alarme</Link> indépendant qui appelle quelqu&apos;un quand le courant, la ventilation ou le régulateur lui-même tombe en panne.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Automatiser des bâtiments existants
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Commencez par les mesures : capteurs sans fil de température et d&apos;humidité à hauteur des animaux, un capteur de dépression et un compteur d&apos;eau par bâtiment.</li>
            <li>Testez l&apos;étanchéité du bâtiment avant de régler le programme de ventilation.</li>
            <li>Remplacez le régulateur ou ajoutez-en un second en secours pour les étapes critiques.</li>
            <li>Connectez la pesée des silos et les compteurs d&apos;eau pour enregistrer la consommation chaque jour.</li>
            <li>Configurez les alarmes et une liste d&apos;astreinte avant de compter sur l&apos;accès à distance.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Questions fréquentes
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Que comprend l&apos;automatisation en élevage avicole ?
          </h3>
          <p>
            En général la ventilation (extracteurs, entrées d&apos;air, rideaux, trappes tunnel), le chauffage et le refroidissement par évaporation, les programmes d&apos;éclairage, les lignes d&apos;aliment et la pesée des silos, les lignes d&apos;eau et les compteurs, le tout piloté par un régulateur qui enregistre les données et déclenche les alarmes.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Quelle différence entre ventilation minimale et ventilation tunnel ?
          </h3>
          <p>
            La ventilation minimale fait tourner des ventilateurs sur minuterie par temps froid pour évacuer humidité et ammoniac sans refroidir les animaux. La ventilation tunnel utilise des ventilateurs à une extrémité du bâtiment pour créer une forte vitesse d&apos;air qui rafraîchit les animaux par temps chaud. La ventilation de transition se situe entre les deux.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Pourquoi la dépression est-elle importante dans un bâtiment avicole ?
          </h3>
          <p>
            La dépression détermine la vitesse à laquelle l&apos;air entre par les entrées d&apos;air et où il va. Si le bâtiment fuit, le régulateur n&apos;atteint pas la dépression visée, l&apos;air frais entre aux mauvais endroits et la consommation d&apos;énergie augmente.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Peut-on automatiser des bâtiments avicoles anciens ?
          </h3>
          <p>
            Oui. Capteurs sans fil, régulateur moderne, compteurs d&apos;eau et pesée des silos s&apos;ajoutent sans reconstruire le bâtiment. Vérifier et améliorer l&apos;étanchéité au préalable rend la nouvelle automatisation bien plus efficace.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Vous développez des régulateurs, capteurs ou systèmes de surveillance pour bâtiments avicoles ?{" "}
          <Link href="/fr/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Contactez-nous</Link> – voir aussi{" "}
          <ArticleServiceLink locale="fr" href="/fr/poultry-farming" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Surveillance avicole</ArticleServiceLink> et <ArticleServiceLink locale="fr" href="/fr/farm-automation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Automatisation agricole</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Vous préparez un projet d'automatisation avicole ?"
        description="Parlez-nous de vos bâtiments et de ce que vous voulez automatiser : nous vous aidons à choisir capteurs, régulateurs et alarmes."
        primaryLabel="Démarrer votre projet"
        primaryHref="/fr/contact"
        secondaryLabel="Surveillance avicole"
        secondaryHref="/fr/poultry-farming"
        secondaryLocale="fr"
      />
    </>
  );
}
