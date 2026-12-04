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
  title: "Surveillance à distance des abreuvoirs et cuves pour le bétail | PawSync",
  description:
    "Comment fonctionne la surveillance à distance des abreuvoirs et des cuves : capteurs à ultrasons, de pression et à flotteur, liaison LoRaWAN ou satellite, et alertes qui repèrent vite les fuites.",
  alternates: buildAlternates("fr", "blog/livestock-water-trough-monitoring"),
  openGraph: buildOpenGraph("fr", "blog/livestock-water-trough-monitoring", {
    url: "/blog/livestock-water-trough-monitoring/og-fr.jpg",
    alt: "Schéma : des capteurs de niveau sur une cuve et un abreuvoir, et un débitmètre sur la conduite, transmettent via LoRaWAN, cellulaire ou satellite à une application qui envoie des alertes niveau bas, baisse rapide et absence de remplissage",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/livestock-water-trough-monitoring/og-fr.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "fr",
  route: "blog/livestock-water-trough-monitoring",
  headline: "Surveillance à distance des abreuvoirs : capteurs, connectivité et alertes",
  description: metadata.description ?? "",
  image: "/blog/livestock-water-trough-monitoring/og-fr.jpg",
});

export default function BlogArticleWaterTroughMonitoringFr() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="fr" items={[{ label: "Blog", href: "/fr/blog" }, { label: "Surveillance des abreuvoirs" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Notes d&apos;ingénierie</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Surveillance à distance des abreuvoirs : capteurs, connectivité et alertes
        </h1>
        <ArticleDate route="blog/livestock-water-trough-monitoring" locale="fr" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Vérifier l&apos;eau est l&apos;une des raisons les plus fréquentes de faire le tour des parcelles chaque jour, et un abreuvoir qui ne se remplit plus peut devenir une urgence pour le bien-être animal en une journée par forte chaleur. <strong>La surveillance à distance de l&apos;eau</strong> remplace ces tournées par un capteur et une alerte. C&apos;est souvent la meilleure première étape de la <Link href="/fr/livestock-technology" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">surveillance du bétail</Link>, car le matériel est fixe, facile à alimenter et vite rentabilisé.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Que mesurer ?
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Niveau de la cuve</strong> : la quantité d&apos;eau stockée, et la vitesse à laquelle elle baisse.</li>
            <li><strong>Niveau de l&apos;abreuvoir</strong> : si les animaux ont réellement de l&apos;eau là où ils boivent. Une cuve pleine avec un flotteur bloqué, c&apos;est quand même un abreuvoir vide.</li>
            <li><strong>Débit ou état de la pompe</strong> : si l&apos;eau circule dans la conduite, et si la pompe ou l&apos;éolienne tourne.</li>
            <li><strong>Pluviométrie</strong> (facultatif) : le contexte du remplissage et de la consommation.</li>
          </ul>

          <figure>
            <Image
              src="/blog/livestock-water-trough-monitoring/diagram-fr.webp"
              alt="Schéma : des capteurs de niveau sur une cuve et un abreuvoir, et un débitmètre sur la conduite, transmettent via LoRaWAN, cellulaire ou satellite à une application qui envoie des alertes niveau bas, baisse rapide et absence de remplissage"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Mesurer le niveau, suivre la tendance, n&apos;alerter que pour ce qui demande une intervention : niveau bas, baisse rapide ou abreuvoir qui ne se remplit plus.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Types de capteurs
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Ultrasons
          </h3>

          <p>
            Monté au-dessus de l&apos;eau, il mesure la distance jusqu&apos;à la surface : rien ne touche l&apos;eau. Les capteurs à ultrasons conviennent bien aux cuves et abreuvoirs ouverts, mais la mousse, les débris, la condensation et les animaux qui touchent le boîtier peuvent fausser les mesures, et le support doit résister aux bovins qui s&apos;y frottent.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Pression immergée
          </h3>

          <p>
            Un capteur étanche au fond de la cuve mesure la hauteur d&apos;eau par la pression. Précis et insensible à l&apos;état de surface, mais il faut un câble dans la cuve et une protection contre le gel, et il doit être ventilé ou compensé en pression atmosphérique.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Interrupteurs à flotteur
          </h3>

          <p>
            Bon marché et très fiables pour une seule tâche : signaler que le niveau est passé sous un seuil. Un bon choix pour une simple alarme &laquo; abreuvoir bas &raquo;.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Débitmètres et capteurs de pompe
          </h3>

          <p>
            Un débitmètre à sortie impulsions sur la conduite d&apos;alimentation montre si l&apos;abreuvoir se remplit. La mesure du courant sur une pompe, ou un capteur de vibrations sur une éolienne, montre si la source fonctionne.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Connectivité : faire remonter la mesure
          </h2>

          <p>
            Les points d&apos;eau sont souvent les équipements les plus isolés d&apos;une exploitation. Trois options couvrent presque tous les cas :
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>LoRaWAN</strong> : des passerelles appartenant à l&apos;exploitation couvrent plusieurs kilomètres en terrain dégagé ; idéal quand de nombreux points d&apos;eau sont à portée. Voir notre <Link href="/fr/blog/lorawan-farm-network-planning" className="font-semibold text-[var(--ts-dark-green)] hover:underline">guide de planification LoRaWAN</Link>.</li>
            <li><strong>Cellulaire</strong> : le plus rapide à installer là où la couverture est bonne.</li>
            <li><strong>Satellite</strong> : pour les forages et abreuvoirs isolés, hors de portée de toute passerelle ou couverture mobile, par exemple en estive. Des essais menés en Australie ont montré que la surveillance des cuves et abreuvoirs par satellite était fiable et économiquement viable en zone isolée.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Les alertes qui comptent
          </h2>

          <p>
            Un niveau d&apos;eau sur un tableau de bord n&apos;est utile que si quelqu&apos;un le regarde. La valeur est dans quelques alertes bien pensées :
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Niveau bas</strong> : sous un seuil défini pour cet abreuvoir ou cette cuve.</li>
            <li><strong>Baisse rapide</strong> : le niveau baisse plus vite que la consommation normale, ce qui signale généralement une fuite, une conduite rompue ou un abreuvoir renversé.</li>
            <li><strong>Absence de remplissage</strong> : l&apos;abreuvoir ne remonte pas après l&apos;abreuvement, signe d&apos;un flotteur, d&apos;une conduite bouchée ou d&apos;une panne de pompe.</li>
            <li><strong>Capteur muet</strong> : l&apos;appareil n&apos;a pas émis ; le problème vient peut-être de la surveillance elle-même.</li>
          </ul>

          <p>
            Exiger qu&apos;une condition dure plusieurs mesures avant d&apos;alerter, et envoyer une alerte plus un rappel plutôt qu&apos;une avalanche, garde des alertes dignes de confiance.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Alimentation et robustesse
          </h2>

          <p>
            La plupart des capteurs d&apos;eau émettent toutes les 15 à 60 minutes, ce qui leur permet de fonctionner des années sur une pile lithium, ou indéfiniment avec un petit panneau solaire. Concevez le boîtier pour l&apos;environnement réel : UV, chaleur, gel, nettoyage au jet, et animaux qui frottent, lèchent et mâchent. Placez câbles et boîtiers hors de portée autant que possible.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Par où commencer
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Listez chaque point d&apos;eau et la fréquence actuelle des vérifications.</li>
            <li>Commencez par les points isolés qui demandent le plus long trajet ou présentent le plus de risque.</li>
            <li>Testez la couverture à chaque point avant de choisir entre LoRaWAN, cellulaire et satellite.</li>
            <li>Définissez par site les alertes niveau bas, baisse rapide et absence de remplissage, et qui les reçoit.</li>
            <li>Ajoutez la mesure de débit ou de pompe là où les défauts de remplissage sont fréquents.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Questions fréquentes
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Comment fonctionne la surveillance à distance des abreuvoirs ?
          </h3>
          <p>
            Un capteur de niveau dans ou au-dessus de l&apos;abreuvoir ou de la cuve mesure le niveau à intervalles réguliers et l&apos;envoie via un réseau basse consommation à une application. Celle-ci suit la tendance et vous alerte quand l&apos;eau est basse, baisse trop vite ou ne se remplit plus.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Quel capteur choisir pour une cuve d&apos;eau au pâturage ?
          </h3>
          <p>
            Les capteurs de pression immergés sont précis et insensibles à la mousse ; les capteurs à ultrasons évitent tout contact avec l&apos;eau. Pour une simple alarme de niveau bas, un interrupteur à flotteur est économique et fiable.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            La surveillance fonctionne-t-elle sans réseau mobile ?
          </h3>
          <p>
            Oui. Les capteurs LoRaWAN émettent vers une passerelle que vous installez, et les capteurs satellite directement vers l&apos;orbite : aucun des deux n&apos;a besoin de réseau mobile au point d&apos;eau.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            À quelle fréquence un capteur d&apos;abreuvoir doit-il émettre ?
          </h3>
          <p>
            Toutes les 15 à 60 minutes, en général. C&apos;est assez fréquent pour repérer une fuite ou un défaut de remplissage dans la journée, tout en gardant une autonomie de plusieurs années.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Besoin de capteurs de niveau ou de passerelles adaptés à votre exploitation et à vos animaux ?{" "}
          <Link href="/fr/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Contactez-nous</Link> – voir aussi{" "}
          <ArticleServiceLink locale="fr" href="/fr/livestock-technology" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Surveillance du bétail</ArticleServiceLink> et <ArticleServiceLink locale="fr" href="/fr/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Surveillance environnementale</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Vous préparez un projet de surveillance de l'eau ?"
        description="Dites-nous combien de points d'eau vous avez et où : nous vous aidons à choisir capteurs, connectivité et alertes."
        primaryLabel="Démarrer votre projet"
        primaryHref="/fr/contact"
        secondaryLabel="Surveillance du bétail"
        secondaryHref="/fr/livestock-technology"
        secondaryLocale="fr"
      />
    </>
  );
}
