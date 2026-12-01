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
  title: "Virtual Fencing for Cattle: GPS Collars & Systems | PawSync",
  description:
    "Custom GPS virtual fencing for livestock: collar hardware, boundary logic and alerts designed to your requirements, not an off-the-shelf product.",
  alternates: buildAlternates("en", "virtual-fencing"),
  openGraph: buildOpenGraph("en", "virtual-fencing"),
};

const capabilities = [
  { icon: Radar, title: "Custom Adjustable Boundaries", description: "Zones can be designed to be drawn and updated in a web or mobile interface — no wires, no posts to move." },
  { icon: Bell, title: "Movement Alerts", description: "Alerts can be designed to notify you when an animal approaches or crosses a boundary." },
  { icon: MapPinned, title: "Multiple Zone Support", description: "Rotate grazing areas or manage separate zones for different groups." },
  { icon: Smartphone, title: "Remote Configuration", description: "Boundaries can be designed to update remotely from the field or office, without an equipment visit." },
  { icon: Vibrate, title: "Audio & Haptic Cues", description: "Progressive collar cues can be designed to warn an animal before it reaches the edge." },
  { icon: ShieldAlert, title: "Boundary-Approach Alerts", description: "Early-warning alerts can be designed for animals moving toward a boundary at speed." },
  { icon: Users, title: "Multi-Animal Zones", description: "Manage boundaries for individual animals or entire herds at once." },
  { icon: Settings2, title: "Tracking Integration", description: "Can be combined with custom GPS tracking hardware into one location-and-boundary system." },
];

const detailsCopy = {
  eyebrow: "How It Works",
  heading: "Inside a GPS Virtual Fencing System",
  intro:
    "A virtual fence is a GPS collar, a set of boundary rules and a way to change them remotely. These are the building blocks we design, and the questions each one has to answer.",
  items: [
    {
      title: "GPS positioning on the collar",
      description:
        "A satellite receiver on the collar works out where the animal is. Fix accuracy, how often a fix is taken and how quickly the receiver gets a fix after waking all affect how close to the line the system can react.",
    },
    {
      title: "Boundary logic runs on the collar",
      description:
        "The collar compares its own position with the stored boundary, so cues still work when the radio link drops. The network is used to update zones and report positions, not to make each decision.",
    },
    {
      title: "Progressive audio and haptic cues",
      description:
        "As an animal approaches the edge, the collar can give an escalating sound or vibration so it can turn back. Whether a mild electrical pulse is used at all depends on the species and on the rules where the system will be used.",
    },
    {
      title: "Connectivity in the paddock",
      description:
        "Collars send positions and receive new boundaries over LoRaWAN, cellular (LTE-M or NB-IoT) or a mix. The choice depends on coverage at the site, how many animals there are and how often data must flow.",
    },
    {
      title: "Power: battery and solar",
      description:
        "GPS fixes, radio messages and cues all use energy. Fix interval, a solar panel on the collar and smart sleep modes decide whether a collar lasts a grazing season or needs regular charging.",
    },
    {
      title: "Collar mechanics and welfare",
      description:
        "The collar must stay in place on a moving, rubbing animal, survive mud, rain and knocks, and fit comfortably. Weight balance, strap design and quick fitting are part of the hardware brief.",
    },
  ],
};

const scope: ServiceScopeCopy = {
  eyebrow: "Engineering Services",
  heading: "How a Virtual Fencing Project Is Scoped",
  intro:
    "Every herd, terrain and region is different, so a virtual fencing system is shaped by the site before any collar is built. These are the parts we work through with you.",
  options: [
    { title: "Collar electronics", description: "GPS receiver, radio, cue drivers, sensors and power management on a board designed for the collar's size and weight." },
    { title: "Firmware and boundary engine", description: "On-collar position checking, cue sequences, fix scheduling and safe behaviour when GPS or the network is lost." },
    { title: "Network and gateways", description: "LoRaWAN, cellular or both, planned from a site survey of the actual grazing areas." },
    { title: "Boundary and herd software", description: "Drawing and scheduling zones, alerts, and data sent to an existing farm platform or a dashboard built for the project." },
    { title: "Prototype and pilot", description: "A small batch of collars tested on a limited group of animals first, to check fit, battery life and boundary behaviour." },
  ],
  stages: ["Requirements", "Concept", "Collar prototype", "Firmware", "Pilot", "Production preparation"],
  tradeoffsHeading: "Engineering trade-offs",
  tradeoffs: [
    { title: "Fix interval vs. battery life", description: "Frequent GPS fixes keep the boundary tight but drain the battery. Collars can take fixes more often only when an animal is near the edge." },
    { title: "LoRaWAN vs. cellular", description: "LoRaWAN is low-power and needs your own gateway; cellular needs no gateway but depends on mobile coverage in the paddock and uses more energy." },
    { title: "Collar weight vs. battery and solar", description: "A bigger battery or solar panel lasts longer but adds weight and bulk. The right balance depends on the animal and how long the collar must run." },
    { title: "Boundary precision vs. animal welfare", description: "Cues must start early enough to give the animal time to respond, so zones are drawn with a margin rather than exactly on the line." },
  ],
  inquiryHeading: "Information that helps us scope a project",
  inquiry: [
    "Animal species, herd size and grazing system",
    "Size and terrain of the areas to manage",
    "Mobile coverage and power available on site",
    "How long the collar must run between charges",
    "The country where the system will be used",
    "Any existing tracking or farm software to connect to",
  ],
  linksHeading: "Related pages and articles",
  links: [
    { label: "Virtual fencing collars: how they work", href: "/blog/virtual-fencing-collars" },
    { label: "GPS cattle tracking", href: "/blog/gps-cattle-tracking" },
    { label: "Animal tracking", href: "/animal-tracking" },
    { label: "Planning a LoRaWAN farm network", href: "/blog/lorawan-farm-network-planning" },
  ],
  note: "This section describes custom engineering services. Reference designs on our Projects page are concepts and prototypes, not products available to purchase.",
};

const faqs = [
  { question: "Does virtual fencing replace physical fencing entirely?", answer: "It can reduce dependency on physical fencing in many settings, but the right approach depends on terrain, animal type, and local requirements — we'll help you assess what fits." },
  { question: "How does an animal learn the boundary?", answer: "Collars typically use a progressive audio cue, and in some systems a brief, gentle pulse, giving the animal a chance to turn back before reaching the edge." },
  { question: "How long does a virtual fencing collar battery last?", answer: "Battery life depends mostly on how often the collar takes a GPS fix and sends data, plus the radio used and any solar charging. We set the power budget around the battery life you need, then choose fix intervals and hardware to meet it." },
  { question: "Can zones be changed remotely?", answer: "They can be. Remote boundary changes through a web or mobile interface can be designed in, so no hardware has to be moved." },
  { question: "What is the difference between a cattle GPS collar and a virtual fencing collar?", answer: "A GPS tracking collar reports where an animal is. A virtual fencing collar also stores the boundary and gives the animal cues as it approaches the edge, so it needs more processing, cue hardware and a tighter power budget." },
  { question: "What happens if the collar loses GPS or network signal?", answer: "That behaviour has to be designed in. Because the boundary check runs on the collar, a lost network link does not stop the cues. If GPS is lost, the collar should stop giving cues rather than guess, and report the problem when it can." },
  { question: "Can virtual fencing be used for horses, sheep or goats?", answer: "The same building blocks apply, but collar size, fit, cue design and animal behaviour differ by species, and some countries restrict collars that use electrical stimulus. Species and location are among the first things we check." },
];

export default function VirtualFencingPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Solutions", href: "/solutions" }, { label: "Virtual Fencing" }]} />

      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8">
        <Eyebrow>Virtual Fencing</Eyebrow>
        <h1 className="mt-3 break-words font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-5xl">
          GPS &amp; Wireless Virtual Fencing
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ts-gray)]">
          Give animals freedom to roam within defined zones, with location
          awareness in place of — or alongside — traditional fencing. Part of
          our{" "}
          <Link href="/livestock-technology" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">
            remote livestock monitoring
          </Link>{" "}
          work. The engineering behind the collar is covered in our{" "}
          <Link href="/blog/virtual-fencing-collars" className="underline decoration-[var(--ts-dark-green)]/30 underline-offset-2 hover:decoration-[var(--ts-dark-green)]">
            virtual fencing collar guide
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <FarmMapDashboard />
      </section>

      <section className="bg-[var(--ts-dark-green)]/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Capabilities</Eyebrow>
            <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
              Boundaries without the wire
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <ServiceCard key={item.title} {...item} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[var(--ts-gray)]">
            These are custom engineering services: we design hardware and
            boundary logic to your requirements. They are not off-the-shelf
            products, and the example on our Projects page is a reference
            design, not a field-tested deployment.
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
            Common questions
          </h2>
        </div>
        <div className="mt-10">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABanner
        heading="Need a Custom Virtual Fencing System?"
        description="We'll design hardware and boundary logic around your animals and land."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="View All Solutions"
        secondaryHref="/solutions"
      />
    </>
  );
}
