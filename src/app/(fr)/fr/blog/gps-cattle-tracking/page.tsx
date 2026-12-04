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
  title: "Traceur GPS pour bovins : boucle ou collier, LoRaWAN ou satellite | PawSync",
  description:
    "Comment fonctionnent les traceurs GPS pour bovins, comment boucles et colliers se comparent en précision et en autonomie, et quand choisir LoRaWAN, le réseau cellulaire ou le satellite.",
  alternates: buildAlternates("fr", "blog/gps-cattle-tracking"),
  openGraph: buildOpenGraph("fr", "blog/gps-cattle-tracking", {
    url: "/blog/gps-cattle-tracking/og-fr.jpg",
    alt: "Schéma : une boucle GPS et un collier GPS envoient leur position via LoRaWAN, le réseau cellulaire ou le satellite vers une carte avec alertes",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/gps-cattle-tracking/og-fr.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "fr",
  route: "blog/gps-cattle-tracking",
  headline: "Suivi GPS des bovins : boucle auriculaire ou collier, et LoRaWAN, cellulaire ou satellite ?",
  description: metadata.description ?? "",
  image: "/blog/gps-cattle-tracking/og-fr.jpg",
});

export default function BlogArticleGpsCattleTrackingFr() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="fr" items={[{ label: "Blog", href: "/fr/blog" }, { label: "Suivi GPS des bovins" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Notes d&apos;ingénierie</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Suivi GPS des bovins : boucle auriculaire ou collier, et LoRaWAN, cellulaire ou satellite ?
        </h1>
        <ArticleDate route="blog/gps-cattle-tracking" locale="fr" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Un <Link href="/fr/animal-tracking" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">système de suivi GPS des bovins</Link> répond à une question simple : où sont mes animaux ? Mais la bonne solution dépend de deux choix faits très tôt : ce que porte l&apos;animal, et comment la position vous parvient. Ce guide traite des deux, avec les compromis que les éleveurs rencontrent vraiment sur le terrain.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Ce que fait réellement un traceur GPS pour bovins
          </h2>

          <p>
            Chaque traceur a deux tâches distinctes. Un <strong>récepteur GNSS</strong> (GPS plus Galileo, GLONASS ou BeiDou) calcule la position de l&apos;animal. Une <strong>radio</strong> transmet ensuite cette position. On parle souvent de &laquo; traceur GPS &raquo; comme si le GPS faisait tout, mais le GPS ne fait que recevoir : la liaison de transmission est un choix de conception à part, qui pèse davantage sur le coût, la couverture et l&apos;autonomie que le récepteur lui-même.
          </p>

          <p>
            Autour de ces deux éléments : un accéléromètre (qui détecte le mouvement et économise l&apos;énergie quand l&apos;animal se repose), une batterie, souvent un petit panneau solaire, et un micrologiciel qui décide à quelle fréquence calculer et envoyer une position.
          </p>

          <figure>
            <Image
              src="/blog/gps-cattle-tracking/diagram-fr.webp"
              alt="Schéma : une boucle GPS et un collier GPS envoient leur position via LoRaWAN, le réseau cellulaire ou le satellite vers une carte avec alertes"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Deux formats, trois chemins de retour : le traceur calcule sa position, une radio distincte la transmet.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Boucle auriculaire ou collier ?
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Boucles GPS
          </h3>

          <p>
            Les boucles sont légères, rapides à poser et familières, puisque les bovins portent déjà des boucles. Leurs limites tiennent à la taille : petite antenne, petite batterie, petite cellule solaire. Une étude comparative évaluée par des pairs, publiée en 2025, a trouvé les colliers GPS bien plus précis à l&apos;arrêt (environ 2 m d&apos;erreur moyenne contre près de 41 m pour les boucles), et les boucles obtenaient bien moins souvent une position une fois posées sur l&apos;animal. Les boucles étaient en revanche nettement moins chères : c&apos;est exactement le compromis.
          </p>

          <p>
            La tenue compte aussi : une boucle arrachée, c&apos;est un appareil perdu et un trou dans les données. Des essais en élevage menés en Australie visaient au moins 85 % de boucles encore en place après deux ans : un bon repère à demander aux fournisseurs.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Colliers GPS
          </h3>

          <p>
            Les colliers ont la place pour une antenne et une batterie plus grandes, et ils sont placés haut sur le cou, avec une vue dégagée du ciel. Résultat : meilleure précision, positions plus fréquentes et plus longue autonomie. Les inconvénients : coût par animal, temps de pose et réglage sur les animaux en croissance. Les colliers sont courants lorsque la position exacte compte, par exemple pour la <Link href="/fr/virtual-fencing" className="font-semibold text-[var(--ts-dark-green)] hover:underline">clôture virtuelle</Link>, où la décision de limite se prend sur l&apos;animal.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Lequel choisir ?
          </h3>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Beaucoup d&apos;animaux, grandes surfaces, &laquo; dans quelle parcelle sont-ils ? &raquo;</strong> : la boucle l&apos;emporte généralement sur le coût par tête.</li>
            <li><strong>Moins d&apos;animaux, positions précises, mises à jour fréquentes ou données de comportement</strong> : le collier.</li>
            <li><strong>Troupeaux mixtes</strong> : beaucoup d&apos;exploitations n&apos;équipent que les meneuses et les animaux à problème, pas chaque tête.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            LoRaWAN, cellulaire ou satellite
          </h2>

          <p>
            La liaison radio détermine où le traceur fonctionne et ce qu&apos;il coûte à l&apos;usage.
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>LoRaWAN</strong> : vous installez une ou plusieurs passerelles sur des points hauts, et les traceurs les atteignent à plusieurs kilomètres en terrain dégagé. Pas d&apos;abonnement par appareil, très peu d&apos;énergie par message, mais la couverture s&apos;arrête là où s&apos;arrêtent vos passerelles. En Europe, la bande 868 MHz impose en outre des limites de temps d&apos;émission. Voir notre <Link href="/fr/blog/lorawan-farm-network-planning" className="font-semibold text-[var(--ts-dark-green)] hover:underline">guide de planification LoRaWAN</Link>.</li>
            <li><strong>Cellulaire (LTE-M / NB-IoT)</strong> : rien à installer, mais ne fonctionne que là où le réseau passe, et chaque appareil a besoin d&apos;un forfait. Adapté aux exploitations plus petites bien couvertes.</li>
            <li><strong>IoT par satellite</strong> : fonctionne presque partout avec une vue du ciel, y compris en estive et sur des parcelles isolées sans réseau ni emplacement pratique pour une passerelle. Plus cher par message, avec une quantité de données limitée.</li>
          </ul>

          <p>
            Sur les grandes surfaces, on combine souvent : LoRaWAN autour du siège d&apos;exploitation et des parcelles principales, satellite pour les animaux qui s&apos;en éloignent.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            À quelle fréquence un traceur doit-il émettre ?
          </h2>

          <p>
            L&apos;intervalle d&apos;émission est le premier levier de l&apos;autonomie. Une position toutes les 15 minutes peut tenir quelques semaines ; une position toutes les quelques heures peut tenir des années. Un bon micrologiciel adapte l&apos;intervalle au comportement : plus souvent quand l&apos;animal se déplace vite ou quitte une zone, moins souvent la nuit au repos. Demandez l&apos;autonomie <em>à l&apos;intervalle dont vous avez besoin</em>, pas dans le meilleur des cas.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Le suivi ne remplace pas l&apos;identification officielle
          </h2>

          <p>
            Les traceurs GPS complètent l&apos;identification obligatoire, ils ne la remplacent pas : en France, les bovins portent deux boucles auriculaires et sont enregistrés dans la BDNI ; dans toute l&apos;UE, ovins et caprins doivent être identifiés électroniquement. Le système de suivi peut associer le numéro officiel à chaque appareil, ce qui rend les données bien plus utiles lors d&apos;une vente ou d&apos;un contrôle.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Liste de vérification avant l&apos;achat
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Repérez où vont vos bovins et testez la couverture radio à ces endroits avant de choisir un réseau.</li>
            <li>Définissez votre besoin : localisation à la parcelle, position exacte, ou aussi le comportement.</li>
            <li>Fixez un intervalle d&apos;émission, puis comparez l&apos;autonomie et la recharge solaire à cet intervalle.</li>
            <li>Demandez les taux de tenue des boucles et la procédure de réglage des colliers.</li>
            <li>Vérifiez où vont les données : application, logiciel d&apos;élevage ou API exploitable.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Questions fréquentes
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Quelle est la précision d&apos;un traceur GPS pour bovins ?
          </h3>
          <p>
            Les colliers bien dégagés vers le ciel atteignent généralement quelques mètres. Les petites boucles sont en général moins précises et obtiennent moins souvent une position une fois sur l&apos;animal, à cause de leur petite antenne et de leur budget énergétique réduit. Pour savoir dans quelle parcelle sont les animaux, cela suffit ; pour des positions exactes, le collier est le choix le plus sûr.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Les traceurs GPS pour bovins ont-ils besoin du réseau mobile ?
          </h3>
          <p>
            Seulement s&apos;ils transmettent par réseau cellulaire. Les traceurs LoRaWAN émettent vers des passerelles que vous installez, et les traceurs satellite directement vers des satellites : les deux fonctionnent là où le téléphone ne passe pas.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Combien de temps dure la batterie d&apos;un traceur pour bovins ?
          </h3>
          <p>
            De quelques semaines à plusieurs années, selon la fréquence des positions, la technologie radio et la présence d&apos;une recharge solaire. L&apos;intervalle d&apos;émission est le facteur principal.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Un traceur peut-il m&apos;alerter si des bovins s&apos;échappent ?
          </h3>
          <p>
            Oui. Une zone tracée sur la carte (géorepérage) déclenche une alerte quand un traceur signale une position à l&apos;extérieur. La réactivité dépend de l&apos;intervalle d&apos;émission : un traceur qui émet toutes les quelques heures ne pourra signaler une sortie que des heures plus tard.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Besoin d&apos;un traceur adapté à votre troupeau, votre terrain ou votre produit ?{" "}
          <Link href="/fr/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Contactez-nous</Link> – voir aussi{" "}
          <ArticleServiceLink locale="fr" href="/fr/animal-tracking" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Suivi des animaux</ArticleServiceLink> et <ArticleServiceLink locale="fr" href="/fr/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Surveillance du bétail</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Vous préparez un projet de suivi des bovins ?"
        description="Parlez-nous de votre troupeau, de vos parcelles et de votre couverture réseau : nous vous aidons à choisir le traceur, le réseau et l'intervalle d'émission."
        primaryLabel="Démarrer votre projet"
        primaryHref="/fr/contact"
        secondaryLabel="Suivi des animaux"
        secondaryHref="/fr/animal-tracking"
        secondaryLocale="fr"
      />
    </>
  );
}
