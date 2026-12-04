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
  title: "Capteurs d'humidité du sol pour l'irrigation intelligente | PawSync",
  description:
    "Guide pratique des capteurs d'humidité du sol pour l'irrigation intelligente : capacitifs, TDR, tensiomètres et sondes à matrice granulaire, profondeur d'installation et étalonnage.",
  alternates: buildAlternates("fr", "blog/soil-moisture-sensors-smart-irrigation"),
  openGraph: buildOpenGraph("fr", "blog/soil-moisture-sensors-smart-irrigation", {
    url: "/blog/soil-moisture-sensors-smart-irrigation/og-fr.jpg",
    alt: "Schéma : des capteurs d'humidité à faible, moyenne et grande profondeur de la zone racinaire transmettent sans fil à une passerelle ; le programmateur ouvre une vanne quand la zone racinaire passe sous un seuil",
  }),
  twitter: { card: "summary_large_image", images: ["/blog/soil-moisture-sensors-smart-irrigation/og-fr.jpg"] },
};

const articleJsonLd = blogPostingJsonLd({
  locale: "fr",
  route: "blog/soil-moisture-sensors-smart-irrigation",
  headline: "Capteurs d'humidité du sol pour l'irrigation intelligente : types, profondeur et précision",
  description: metadata.description ?? "",
  image: "/blog/soil-moisture-sensors-smart-irrigation/og-fr.jpg",
});

export default function BlogArticleSoilMoistureSensorsFr() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }} />
      <Breadcrumb locale="fr" items={[{ label: "Blog", href: "/fr/blog" }, { label: "Capteurs d'humidité du sol" }]} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Eyebrow>Notes d&apos;ingénierie</Eyebrow>
        <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
          Capteurs d&apos;humidité du sol pour l&apos;irrigation intelligente : types, profondeur et précision
        </h1>
        <ArticleDate route="blog/soil-moisture-sensors-smart-irrigation" locale="fr" />
        <p className="mt-4 text-sm text-[var(--ts-gray)]">
          Un <Link href="/fr/smart-irrigation" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">système d&apos;irrigation intelligente</Link> ne vaut que par ce qu&apos;il sait du sol. Les capteurs d&apos;humidité du sol indiquent quand la zone racinaire s&apos;assèche et jusqu&apos;où chaque irrigation est réellement descendue, pour arroser quand la culture en a besoin, pas selon le calendrier. Ce guide présente les principaux types de capteurs, où les placer et les pièges de précision à surveiller.
        </p>

        <div className="prose-content mt-8 space-y-6 text-base leading-relaxed text-[var(--ts-navy)]">
          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Deux familles de capteurs
          </h2>

          <p>
            Les capteurs d&apos;humidité du sol mesurent l&apos;une de deux grandeurs. <strong>Les capteurs de teneur en eau</strong> estiment la quantité d&apos;eau présente, généralement en teneur volumique (% vol.). <strong>Les capteurs de potentiel hydrique</strong> (tension) mesurent la force avec laquelle le sol retient l&apos;eau, plus proche de ce que ressent réellement une racine. Les deux servent au pilotage, mais ne se lisent pas de la même façon.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Capteurs capacitifs et FDR (teneur en eau)
          </h3>

          <p>
            Le type le plus courant en irrigation intelligente. Un champ électrique autour de la sonde varie avec l&apos;eau du sol. Peu coûteux, ils mesurent en continu et se prêtent bien à la transmission sans fil. Les limites : la température et la salinité influencent les mesures, et ils doivent être étalonnés pour chaque type de sol pour donner des valeurs absolues précises.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Capteurs TDR (teneur en eau)
          </h3>

          <p>
            La réflectométrie dans le domaine temporel mesure la vitesse d&apos;une impulsion le long de la sonde. Plus précis et moins sensibles à la salinité que les sondes capacitives simples, mais plus chers : courants en recherche et sur cultures à forte valeur.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Tensiomètres (potentiel hydrique)
          </h3>

          <p>
            Un tube rempli d&apos;eau terminé par une bougie en céramique poreuse. Les guides techniques le décrivent comme le capteur de tension le plus réactif, mais aussi le plus exigeant en entretien : il faut le remplir, et il décroche en sol très sec. Des bougies différentes existent pour les sols sableux et argileux.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Blocs de gypse et sondes à matrice granulaire (potentiel hydrique)
          </h3>

          <p>
            Les blocs de gypse et sondes à matrice granulaire (comme Watermark) estiment la tension à partir de la résistance électrique. Bon marché et peu exigeantes, elles couvrent une plage plus sèche que les tensiomètres, mais réagissent plus lentement.
          </p>

          <figure>
            <Image
              src="/blog/soil-moisture-sensors-smart-irrigation/diagram-fr.webp"
              alt="Schéma : des capteurs d'humidité à faible, moyenne et grande profondeur de la zone racinaire transmettent sans fil à une passerelle ; le programmateur ouvre une vanne quand la zone racinaire passe sous un seuil"
              width={1752}
              height={897}
              sizes="(min-width: 768px) 704px, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--ts-navy)]/8"
            />
            <figcaption className="mt-3 text-center text-sm text-[var(--ts-gray)]">
              Des capteurs à plusieurs profondeurs dans la zone racinaire, une liaison sans fil et un programmateur qui irrigue quand l&apos;eau du sol passe sous une consigne.
            </figcaption>
          </figure>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Où placer les capteurs
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Dans la zone racinaire active</strong>, pas en surface. Pour beaucoup de grandes cultures, cela veut dire des capteurs à deux ou trois profondeurs.</li>
            <li><strong>Un capteur profond sous les racines</strong> : s&apos;il s&apos;humidifie après l&apos;irrigation, l&apos;eau draine au-delà de la culture et se perd.</li>
            <li><strong>À des endroits représentatifs</strong> : sol typique, plantes typiques, dans la zone mouillée du goutte-à-goutte ou des micro-asperseurs.</li>
            <li><strong>Une station par zone de gestion</strong> : les zones de texture de sol ou de culture différentes ont besoin de leurs propres capteurs.</li>
          </ul>

          <p>
            Un bon contact avec le sol compte autant que l&apos;emplacement : les poches d&apos;air autour de la sonde donnent de fausses lectures sèches.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Des mesures aux décisions d&apos;irrigation
          </h2>

          <p>
            Déterminez la <em>capacité au champ</em> de votre sol : la valeur 12 à 24 heures après une forte pluie ou irrigation, une fois l&apos;eau libre drainée. Fixez ensuite un seuil de déclenchement, auquel vous irriguez avant que la culture ne souffre. Beaucoup de producteurs irriguent quand environ la moitié de la réserve utile est consommée, en ajustant selon la culture et le stade. Pour les capteurs de tension, la capacité au champ est couramment estimée à environ 33 kPa (centibars).
          </p>

          <p>
            Observez aussi la forme de la courbe après chaque irrigation : si le capteur profond ne bouge jamais, l&apos;eau n&apos;est pas descendue ; s&apos;il grimpe fortement, vous avez trop arrosé.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Sans fil et automatisation
          </h2>

          <p>
            Les capteurs au champ sont souvent répartis sur de nombreux hectares sans alimentation : les réseaux sans fil basse consommation comme LoRaWAN ou le cellulaire sont donc la norme, avec un enregistreur rechargé par panneau solaire à chaque station. Un programmateur peut alors ouvrir automatiquement les vannes quand une zone atteint son seuil, ou simplement alerter l&apos;exploitant qui décide. Une étude de 2025 cite un essai où l&apos;irrigation intelligente a réduit la consommation d&apos;eau d&apos;environ 20 % en maintenant l&apos;humidité du sol dans une plage définie. Les résultats dépendent beaucoup de la culture, du sol et du climat, mais le principe reste le même.
          </p>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Erreurs fréquentes
          </h2>

          <ol className="list-decimal space-y-2 pl-6">
            <li>Se fier à l&apos;étalonnage d&apos;usine sur des sols particuliers : vérifiez avec un échantillon de sol.</li>
            <li>Un seul capteur à une seule profondeur pour toute la parcelle.</li>
            <li>Placer les sondes hors de la zone mouillée des lignes de goutte-à-goutte.</li>
            <li>Ignorer l&apos;effet de la salinité sur les mesures capacitives.</li>
            <li>Collecter des données sans jamais fixer de seuils de déclenchement ni d&apos;alertes.</li>
          </ol>

          <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-[var(--ts-navy)]">
            Questions fréquentes
          </h2>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Quel capteur d&apos;humidité du sol choisir pour l&apos;irrigation ?
          </h3>
          <p>
            Les capteurs capacitifs sont le choix habituel pour une surveillance sans fil en continu, car ils sont abordables et demandent peu d&apos;entretien. Les tensiomètres réagissent le plus vite en sol humide, les sondes à matrice granulaire conviennent à moindre coût en conditions plus sèches, et la TDR offre la meilleure précision pour un prix plus élevé.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            À quelle profondeur placer les capteurs d&apos;humidité du sol ?
          </h3>
          <p>
            Dans la zone racinaire active, en général à deux ou trois profondeurs, plus un capteur sous les racines pour détecter le drainage. Les profondeurs exactes dépendent de la culture et de son enracinement.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Faut-il étalonner les capteurs d&apos;humidité du sol ?
          </h3>
          <p>
            Les capteurs de teneur en eau sont influencés par le type de sol, la température et la salinité : un étalonnage sur votre sol améliore la précision. Même sans étalonnage, ils restent utiles pour suivre les tendances et voir quand le sol s&apos;assèche.
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-semibold text-[var(--ts-navy)]">
            Les capteurs d&apos;humidité du sol peuvent-ils piloter l&apos;irrigation automatiquement ?
          </h3>
          <p>
            Oui. Reliés à un programmateur, ils peuvent ouvrir les vannes quand une zone atteint son seuil et arrêter quand l&apos;objectif est atteint, ou simplement alerter une personne qui décide.
          </p>
        </div>

        <p className="mt-10 border-t border-[var(--ts-navy)]/10 pt-6 text-sm text-[var(--ts-gray)]">
          Besoin de capteurs de sol, d&apos;enregistreurs ou de programmateurs pour votre exploitation ou votre produit ?{" "}
          <Link href="/fr/contact" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Contactez-nous</Link> – voir aussi{" "}
          <ArticleServiceLink locale="fr" href="/fr/smart-irrigation" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Irrigation intelligente</ArticleServiceLink> et <ArticleServiceLink locale="fr" href="/fr/environmental-monitoring" className="font-semibold text-[var(--ts-dark-green)] hover:underline">Surveillance environnementale</ArticleServiceLink>.
        </p>
      </article>

      <CTABanner
        heading="Vous préparez un projet d'irrigation intelligente ?"
        description="Parlez-nous de vos cultures, de vos sols et de votre ressource en eau : nous vous aidons à choisir capteurs, connectivité et logique de pilotage."
        primaryLabel="Démarrer votre projet"
        primaryHref="/fr/contact"
        secondaryLabel="Irrigation intelligente"
        secondaryHref="/fr/smart-irrigation"
        secondaryLocale="fr"
      />
    </>
  );
}
