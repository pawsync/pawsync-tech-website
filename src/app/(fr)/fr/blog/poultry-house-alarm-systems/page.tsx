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
  title: "Système d'alarme pour bâtiment avicole & surveillance à distance | PawSync",
  description:
    "Ce qu'un système d'alarme et de surveillance à distance doit couvrir dans un bâtiment avicole (température, électricité, ventilation, eau) et comment faire parvenir vite les alertes à la bonne personne.",
  alternates: buildAlternates("fr", "blog/poultry-house-alarm-systems"),
  openGraph: buildOpenGraph("fr", "blog/poultry-house-alarm-systems", {
    url: "/blog/poultry-house-alarm-systems/og-fr.jpg",
    alt: "Schéma : des capteurs sans fil de température, d'humidité, d'électricité, de ventilation, d'eau et d'ammoniac dans un bâtiment avicole alimentent une centrale d'alarme avec batterie de secours, qui appelle, envoie des SMS et des notifications à une liste d'astreinte",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/poultry-house-alarm-systems/og-fr.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "fr",
  route: "blog/poultry-house-alarm-systems",
  headline: "Systèmes d'alarme pour bâtiments avicoles : que surveiller et comment fonctionnent les alertes à distance",
  description: metadata.description ?? "",
  image: "/blog/poultry-house-alarm-systems/og-fr.jpg",
});

export default function BlogArticlePoultryHouseAlarmsFr() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="fr" items={[{ label: "Blog", href: "/fr/blog" }, { label: "Alarmes pour bâtiments avicoles" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Notes d&apos;ingénierie</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Systèmes d&apos;alarme pour bâtiments avicoles : que surveiller et comment fonctionnent les alertes à distance
        </h1>
        <ArticleDate route="blog/poultry-house-alarm-systems" locale="fr" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Dans un bâtiment avicole peuplé, une panne de ventilation ou de courant peut devenir dangereuse en quelques minutes. C&apos;est pourquoi un système d&apos;alarme fait partie de tout <Link href="/fr/poultry-farming" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">système de surveillance avicole</Link>, et pourquoi les capteurs sans fil et les alertes à distance remplacent peu à peu la sirène que seule une personne sur place peut entendre. Ce guide explique quoi surveiller, comment les alertes doivent être transmises et quoi vérifier avant de faire confiance à un système.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Pourquoi les bâtiments avicoles ont besoin d&apos;alarmes
          </h2>

          <p>
            Les bâtiments de poulets de chair et de pondeuses dépendent de ventilateurs, de chauffages, de pads de refroidissement et d&apos;un éclairage qui fonctionnent en continu. Quand un groupe de ventilateurs ou l&apos;alimentation électrique tombe en panne, la température peut évoluer très vite à forte densité. Le régulateur d&apos;ambiance gère le bâtiment ; un système d&apos;alarme indépendant sert à prévenir une personne quand le régulateur, le courant ou l&apos;équipement lâche.
          </p>

          <figure>
            <Image
              src="/blog/poultry-house-alarm-systems/diagram-fr.webp"
              alt="Schéma : des capteurs sans fil de température, d'humidité, d'électricité, de ventilation, d'eau et d'ammoniac dans un bâtiment avicole alimentent une centrale d'alarme avec batterie de secours, qui appelle, envoie des SMS et des notifications à une liste d'astreinte"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Des capteurs dans le bâtiment, une centrale d&apos;alarme avec sa propre batterie, et une liste d&apos;astreinte qui continue d&apos;appeler jusqu&apos;à ce que quelqu&apos;un réponde.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Que surveiller ?
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Température haute et basse</strong> : idéalement en plusieurs points et à hauteur des animaux, comparée à la consigne pour l&apos;âge du lot.</li>
            <li><strong>Coupure secteur et perte de phase</strong> : la première alarme en cas de panne de courant, et le déclencheur du groupe électrogène et de la ventilation de secours.</li>
            <li><strong>Ventilation</strong> : état de marche des ventilateurs ou dépression, pour repérer un ventilateur en panne avant même que la température ne bouge.</li>
            <li><strong>Humidité</strong> : une humidité élevée dégrade la litière et aggrave le stress thermique.</li>
            <li><strong>Débit d&apos;eau</strong> : une chute brutale peut signaler une ligne bouchée, un pic une fuite.</li>
            <li><strong>Ammoniac et CO₂</strong> : ils évoluent plus lentement, mais comptent pour le bien-être et les choix de ventilation. Notre <Link href="/fr/blog/poultry-house-air-quality-sensors" className="font-semibold text-[var(--ts-dark-green)] hover:underline">guide des capteurs de qualité d&apos;air en bâtiment avicole</Link> traite du choix et de l&apos;emplacement.</li>
            <li><strong>Incendie, fumée et intrusion</strong> : souvent sur la même centrale.</li>
            <li><strong>Défauts d&apos;alimentation</strong> : surcharge moteur ou silos vides.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Comment les alertes parviennent aux personnes
          </h2>

          <p>
            Une alarme ne vaut que par sa transmission. Les systèmes éprouvés appellent, envoient des SMS ou des notifications à une liste de personnes, l&apos;une après l&apos;autre, et escaladent jusqu&apos;à ce que quelqu&apos;un acquitte. À rechercher :
          </p>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Plusieurs canaux</strong> : appel vocal, SMS et notification d&apos;application, car un réseau peut être en panne.</li>
            <li><strong>Une liste d&apos;astreinte avec escalade</strong> : si la première personne n&apos;acquitte pas, la suivante est appelée.</li>
            <li><strong>L&apos;acquittement</strong> : pour que tout le monde sache que l&apos;alarme est prise en charge.</li>
            <li><strong>Un message clair</strong> : quel bâtiment, quel capteur, quelle valeur.</li>
          </ul>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Conçu pour fonctionner quand le courant ne fonctionne plus
          </h2>

          <p>
            L&apos;alarme doit survivre à la panne qu&apos;elle signale. Cela suppose une batterie de secours dans la centrale elle-même, une voie de transmission indépendante de la connexion internet de l&apos;exploitation, une surveillance de cette batterie, et des entrées qui signalent un fil coupé au lieu de tomber en panne en silence. Les systèmes de référence tiennent aussi un journal d&apos;alarmes infalsifiable et peuvent commander directement des ventilateurs ou trappes de secours via des sorties relais.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Capteurs filaires ou sans fil ?
          </h2>

          <p>
            Les centrales classiques utilisent des entrées filaires, robustes mais coûteuses à tirer le long de grands bâtiments et sur plusieurs sites. <strong>Les capteurs sans fil pour volailles</strong> permettent de placer de nombreux capteurs de température et d&apos;humidité à hauteur des animaux et d&apos;équiper des bâtiments anciens sans nouveau câblage. Les compromis : l&apos;entretien des piles et une couverture radio fiable dans des bâtiments à bardage métallique, deux points qu&apos;une bonne conception sait résoudre, mais qui méritent d&apos;être posés.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Testez, régulièrement
          </h2>

          <p>
            Beaucoup de défaillances d&apos;alarme se découvrent lors d&apos;une vraie urgence : un ancien numéro dans la liste, un capteur débranché, une sirène coupée. Programmez des alarmes de test automatiques, revoyez la liste d&apos;astreinte à chaque lot et notez ce qui s&apos;est passé à chaque alarme.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Liste de vérification avant de faire confiance à un système
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Alerte-t-il en cas de coupure de courant même quand internet est coupé sur l&apos;exploitation ?</li>
            <li>Combien de temps la centrale tient-elle sur batterie ?</li>
            <li>Continue-t-elle d&apos;appeler la liste jusqu&apos;à ce que quelqu&apos;un acquitte ?</li>
            <li>Un fil de capteur coupé ou un capteur sans fil muet déclenche-t-il une alarme ?</li>
            <li>Enregistre-t-elle chaque alarme et chaque acquittement ?</li>
            <li>Peut-elle déclencher directement la ventilation de secours ?</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Questions fréquentes
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Que doit surveiller une alarme de bâtiment avicole ?
          </h3>
          <p>
            Au minimum la température haute et basse, la coupure secteur ou de phase, et la ventilation. La plupart des élevages ajoutent l&apos;humidité, le débit d&apos;eau, l&apos;incendie et, de plus en plus, l&apos;ammoniac et le CO₂.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Comment fonctionnent les alertes de surveillance avicole à distance ?
          </h3>
          <p>
            Les capteurs transmettent à une centrale ou une passerelle qui compare les mesures à des seuils. Quand un seuil est dépassé, elle appelle, envoie des SMS ou des notifications à une liste de personnes, en escaladant jusqu&apos;à ce que quelqu&apos;un acquitte.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Les capteurs sans fil fonctionnent-ils dans des bâtiments métalliques ?
          </h3>
          <p>
            Oui, avec une bonne préparation. Le bardage métallique bloque les ondes radio : on place donc des passerelles ou des répéteurs dans chaque bâtiment ou à proximité, et on vérifie la couverture à l&apos;installation.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Que se passe-t-il en cas de coupure de courant ?
          </h3>
          <p>
            Un système d&apos;alarme bien conçu possède sa propre batterie de secours et une voie de transmission indépendante du secteur : la coupure de courant est alors l&apos;une des premières alarmes envoyées.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Vous développez des capteurs ou du matériel d&apos;alarme pour bâtiments avicoles ?{" "}
          <Link href="/fr/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Contactez-nous</Link> – voir aussi{" "}
          <ArticleServiceLink locale="fr" href="/fr/poultry-farming" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Surveillance avicole</ArticleServiceLink> et <ArticleServiceLink locale="fr" href="/fr/emergency-detection" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Détection d'urgence</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Vous préparez un projet de surveillance avicole ?"
        description="Parlez-nous de vos bâtiments et de ce que vous devez surveiller : nous vous aidons à choisir capteurs, logique d'alarme et connectivité."
        primaryLabel="Démarrer votre projet"
        primaryHref="/fr/contact"
        secondaryLabel="Surveillance avicole"
        secondaryHref="/fr/poultry-farming"
        secondaryLocale="fr"
      />
    </>
  );
}
