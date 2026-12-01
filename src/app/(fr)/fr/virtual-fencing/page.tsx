import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  MapPinned,
  Radar,
  Settings2,
  ShieldAlert,
  Smartphone,
  Users,
  Vibrate,
} from "lucide-react";
import Breadcrumb from "@/components/terrasense/Breadcrumb";
import Eyebrow from "@/components/terrasense/Eyebrow";
import ServiceCard from "@/components/terrasense/ServiceCard";
import FarmMapDashboard from "@/components/terrasense/FarmMapDashboard";
import FAQAccordion from "@/components/terrasense/FAQAccordion";
import ServiceScope, { type ServiceScopeCopy } from "@/components/terrasense/ServiceScope";
import CTABanner from "@/components/terrasense/CTABanner";
import { buildAlternates, buildOpenGraph } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Clôture virtuelle GPS pour le bétail | PawSync",
  description:
    "Conception sur mesure de clôtures virtuelles GPS pour le bétail : matériel de collier, logique de limites et alertes selon vos exigences.",
  alternates: buildAlternates("fr", "virtual-fencing"),
  openGraph: buildOpenGraph("fr", "virtual-fencing"),
};

const capabilities = [
  { icon: Radar, title: "Limites personnalisées et ajustables", description: "Les zones peuvent être conçues pour être tracées et mises à jour dans une interface web ou mobile — sans fil, sans poteaux à déplacer." },
  { icon: Bell, title: "Alertes de mouvement", description: "Des alertes peuvent être prévues pour signaler qu'un animal s'approche d'une limite ou la franchit." },
  { icon: MapPinned, title: "Prise en charge de plusieurs zones", description: "Faites tourner les zones de pâturage ou gérez des zones distinctes pour différents groupes." },
  { icon: Smartphone, title: "Configuration à distance", description: "Les limites peuvent être conçues pour se mettre à jour à distance, depuis le terrain ou le bureau, sans intervention sur site." },
  { icon: Vibrate, title: "Signaux audio et haptiques", description: "Des signaux progressifs sur le collier peuvent être conçus pour avertir un animal avant qu'il n'atteigne la limite." },
  { icon: ShieldAlert, title: "Alertes d'approche de limite", description: "Des alertes précoces peuvent être prévues lorsqu'un animal se dirige rapidement vers une limite." },
  { icon: Users, title: "Zones multi-animaux", description: "Gérez des limites pour des animaux individuels ou des troupeaux entiers à la fois." },
  { icon: Settings2, title: "Intégration avec le suivi", description: "Peut être associé à un matériel de suivi GPS sur mesure pour un système combiné de localisation et de délimitation." },
];

const faqs = [
  { question: "La clôture virtuelle remplace-t-elle entièrement la clôture physique ?", answer: "Elle peut réduire la dépendance à la clôture physique dans de nombreux contextes, mais la bonne approche dépend du terrain, du type d'animal et des exigences locales — nous vous aidons à évaluer ce qui convient." },
  { question: "Comment un animal apprend-il la limite ?", answer: "Les colliers utilisent généralement un signal audio progressif et, sur certains systèmes, une brève impulsion douce, donnant à l'animal l'occasion de faire demi-tour avant d'atteindre la limite." },
  { question: "Les zones peuvent-elles être modifiées à distance ?", answer: "C'est possible : la modification des limites via une interface web ou mobile peut être prévue, sans avoir à déplacer le matériel." },
  { question: "Quelle est l'autonomie d'un collier de clôture virtuelle ?", answer: "Elle dépend surtout de la fréquence à laquelle le collier calcule une position GPS et envoie des données, ainsi que de la radio utilisée et d'une éventuelle recharge solaire. Nous fixons le budget énergétique selon l'autonomie nécessaire, puis choisissons l'intervalle de positionnement et le matériel en conséquence." },
  { question: "Quelle différence entre un collier GPS pour bovins et un collier de clôture virtuelle ?", answer: "Un collier de suivi GPS indique où se trouve l'animal. Un collier de clôture virtuelle enregistre en plus la limite et envoie des signaux à l'animal lorsqu'il s'en approche : il demande davantage de calcul, du matériel de signalisation et un budget énergétique plus serré." },
  { question: "Que se passe-t-il si le collier perd le GPS ou le réseau ?", answer: "Ce comportement doit être prévu dès la conception. Comme la vérification de la limite se fait sur le collier, une coupure réseau n'arrête pas les signaux. En cas de perte du GPS, le collier doit cesser d'émettre des signaux plutôt que deviner, et signaler le problème dès que possible." },
  { question: "La clôture virtuelle convient-elle aux chevaux, moutons ou chèvres ?", answer: "Les briques sont les mêmes, mais la taille du collier, son ajustement, la conception des signaux et le comportement diffèrent selon l'espèce, et certains pays encadrent les colliers à stimulation électrique. L'espèce et le pays d'utilisation font partie des premiers points que nous vérifions." },
];

const detailsCopy = {
  eyebrow: "Fonctionnement",
  heading: "Les composants d'une clôture virtuelle GPS",
  intro:
    "Une clôture virtuelle, c'est un collier GPS, des règles de limites et un moyen de les modifier à distance. Voici les briques que nous concevons et les questions auxquelles chacune doit répondre.",
  items: [
    { title: "Positionnement GPS sur le collier", description: "Un récepteur satellite dans le collier calcule la position de l'animal. La précision, la fréquence des positions et le temps nécessaire pour obtenir une position au réveil déterminent à quelle distance de la limite le système peut réagir." },
    { title: "La logique de limite tourne sur le collier", description: "Le collier compare lui-même sa position à la limite enregistrée, si bien que les signaux fonctionnent même quand la liaison radio est coupée. Le réseau sert à mettre à jour les zones et à remonter les positions, pas à prendre chaque décision." },
    { title: "Signaux sonores et vibrations progressifs", description: "Quand un animal s'approche du bord, le collier peut émettre un son ou une vibration croissants pour qu'il fasse demi-tour. L'utilisation éventuelle d'une légère impulsion électrique dépend de l'espèce et de la réglementation du pays d'utilisation." },
    { title: "Connectivité au pâturage", description: "Les colliers envoient leurs positions et reçoivent les nouvelles limites via LoRaWAN, le réseau cellulaire (LTE-M ou NB-IoT) ou les deux. Le choix dépend de la couverture sur site, du nombre d'animaux et de la fréquence des données." },
    { title: "Énergie : batterie et solaire", description: "Positions GPS, messages radio et signaux consomment de l'énergie. L'intervalle de positionnement, un panneau solaire sur le collier et des modes veille bien conçus décident si un collier tient une saison de pâturage ou doit être rechargé régulièrement." },
    { title: "Mécanique et bien-être animal", description: "Le collier doit rester en place sur un animal qui bouge et se frotte, résister à la boue, à la pluie et aux chocs, et être confortable. Répartition du poids, sangle et pose rapide font partie du cahier des charges matériel." },
  ],
};

const scope: ServiceScopeCopy = {
  eyebrow: "Services d'ingénierie",
  heading: "Comment se définit un projet de clôture virtuelle",
  intro:
    "Chaque troupeau, terrain et région est différent : une clôture virtuelle se conçoit d'abord à partir du site, avant de fabriquer le moindre collier. Voici les points que nous étudions avec vous.",
  options: [
    { title: "Électronique du collier", description: "Récepteur GPS, radio, pilotes de signaux, capteurs et gestion de l'énergie sur une carte conçue pour la taille et le poids du collier." },
    { title: "Firmware et moteur de limites", description: "Vérification de position sur le collier, séquences de signaux, planification des positions GPS et comportement sûr en cas de perte du GPS ou du réseau." },
    { title: "Réseau et passerelles", description: "LoRaWAN, cellulaire ou les deux, planifiés à partir d'une étude radio sur les pâturages réels." },
    { title: "Logiciel de limites et de troupeau", description: "Tracé et planification des zones, alertes, et données envoyées vers une plateforme existante ou un tableau de bord créé pour le projet." },
    { title: "Prototype et pilote", description: "Une petite série de colliers testée d'abord sur un groupe limité d'animaux, pour vérifier l'ajustement, l'autonomie et le comportement aux limites." },
  ],
  stages: ["Exigences", "Concept", "Prototype de collier", "Firmware", "Pilote", "Préparation de la série"],
  tradeoffsHeading: "Compromis techniques",
  tradeoffs: [
    { title: "Intervalle GPS vs autonomie", description: "Des positions fréquentes rendent la limite précise mais vident la batterie. Le collier peut augmenter la fréquence seulement quand l'animal est proche du bord." },
    { title: "LoRaWAN vs cellulaire", description: "LoRaWAN consomme peu et nécessite votre propre passerelle ; le cellulaire n'en demande pas mais dépend de la couverture mobile au pâturage et consomme davantage." },
    { title: "Poids du collier vs batterie et solaire", description: "Une batterie plus grosse ou un panneau solaire durent plus longtemps mais alourdissent le collier. Le bon équilibre dépend de l'animal et de l'autonomie visée." },
    { title: "Précision de la limite vs bien-être", description: "Les signaux doivent commencer assez tôt pour laisser à l'animal le temps de réagir : les zones sont donc tracées avec une marge plutôt qu'exactement sur la ligne." },
  ],
  inquiryHeading: "Informations utiles pour cadrer un projet",
  inquiry: [
    "Espèce, taille du troupeau et système de pâturage",
    "Surface et relief des zones à gérer",
    "Couverture mobile et alimentation disponibles sur site",
    "Autonomie nécessaire entre deux recharges",
    "Le pays où le système sera utilisé",
    "Logiciel de suivi ou d'exploitation existant à connecter",
  ],
  linksHeading: "Pages et articles associés",
  links: [
    { label: "Colliers de clôture virtuelle : comment ils fonctionnent", href: "/fr/blog/virtual-fencing-collars" },
    { label: "Suivi des animaux", href: "/fr/animal-tracking" },
    { label: "Surveillance du bétail à distance", href: "/fr/livestock-technology" },
    { label: "Planifier un réseau LoRaWAN agricole", href: "/fr/blog/lorawan-farm-network-planning" },
  ],
  note: "Cette section décrit des services d'ingénierie sur mesure. Les conceptions de référence de notre page Projets sont des concepts et des prototypes, pas des produits disponibles à l'achat.",
};

export default function VirtualFencingPageFr() {
  return (
    <>
      <Breadcrumb locale="fr" items={[{ label: "Solutions", href: "/fr/solutions" }, { label: "Clôture virtuelle" }]} />

      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8">
        <Eyebrow>Clôture virtuelle</Eyebrow>
        <h1 className="mt-3 break-words font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-5xl">
          Clôture virtuelle GPS &amp; sans fil
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ts-gray)]">
          Donnez aux animaux la liberté de se déplacer dans des zones
          définies, grâce à un suivi de localisation à la place — ou
          en complément — de la clôture traditionnelle. Ce service fait partie de nos travaux de{" "}
          <Link href="/fr/livestock-technology" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">
            surveillance du bétail à distance
          </Link>
          . La technique du collier est détaillée dans notre{" "}
          <Link href="/fr/blog/virtual-fencing-collars" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">
            article sur la clôture virtuelle
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <FarmMapDashboard locale="fr" />
      </section>

      <section className="bg-[var(--ts-dark-green)]/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Fonctionnalités</Eyebrow>
            <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
              Des limites sans fil
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <ServiceCard key={item.title} locale="fr" {...item} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[var(--ts-gray)]">
            Il s&apos;agit de services d&apos;ingénierie sur mesure : nous
            concevons le matériel et la logique de délimitation selon vos
            exigences. Ce ne sont pas des produits standard, et l&apos;exemple
            de notre page Projets est un modèle de référence, et non un
            déploiement testé sur le terrain.
          </p>
        </div>
      </section>

      <section aria-labelledby="vf-details-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{detailsCopy.eyebrow}</Eyebrow>
          <h2 id="vf-details-heading" className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
            {detailsCopy.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--ts-gray)]">{detailsCopy.intro}</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {detailsCopy.items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[var(--ts-navy)]/8 bg-white p-6 shadow-[0_1px_2px_rgba(14,27,38,0.04)]">
              <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-[var(--ts-navy)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ts-gray)]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <ServiceScope id="vf-scope" copy={scope} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
            Questions fréquentes
          </h2>
        </div>
        <div className="mt-10">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner
        heading="Besoin d'un système de clôture virtuelle sur mesure ?"
        description="Nous concevrons le matériel et la logique de délimitation selon vos animaux et votre terrain."
        primaryLabel="Démarrer votre projet"
        primaryHref="/fr/contact"
        secondaryLabel="Voir toutes les solutions"
        secondaryHref="/fr/solutions"
      />
    </>
  );
}
