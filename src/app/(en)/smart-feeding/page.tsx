import type { Metadata } from "next";
import {
  ArrowDown,
  Cpu,
  Gauge,
  Hash,
  History,
  MonitorSmartphone,
  Settings2,
  ShieldAlert,
  UtensilsCrossed,
} from "lucide-react";
import Breadcrumb from "@/components/terrasense/Breadcrumb";
import PagePhoto from "@/components/terrasense/PagePhoto";
import Eyebrow from "@/components/terrasense/Eyebrow";
import ServiceScope, { type ServiceScopeCopy } from "@/components/terrasense/ServiceScope";
import ServiceCard from "@/components/terrasense/ServiceCard";
import FAQAccordion from "@/components/terrasense/FAQAccordion";
import CTABanner from "@/components/terrasense/CTABanner";
import { buildAlternates, buildOpenGraph } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Smart Pet Feeder Development | PawSync",
  description:
    "Smart pet feeder development: portion-control firmware, load-cell feed sensing, RFID recognition and app connectivity.",
  alternates: buildAlternates("en", "smart-feeding"),
  openGraph: buildOpenGraph("en", "smart-feeding"),
};

const capabilities = [
  { icon: Settings2, title: "Scheduled Dispensing", description: "Automated feeding on a configurable daily or multi-time schedule." },
  { icon: Gauge, title: "Portion Control", description: "Dispensing amounts set per animal or group, with accuracy calibrated during development." },
  { icon: Hash, title: "RFID Animal Identification", description: "Recognize individual animals to feed the right diet to the right one." },
  { icon: UtensilsCrossed, title: "Feed-Level Sensors", description: "Level sensing can be designed to warn you before a hopper or silo runs out." },
  { icon: ShieldAlert, title: "Jam & Fault Detection", description: "Fault detection can be designed to alert you when a motor, auger or dispensing line isn't working correctly." },
  { icon: MonitorSmartphone, title: "Remote Monitoring", description: "Feeding status and history can be made viewable on a phone or web dashboard developed for your project." },
  { icon: History, title: "Consumption History", description: "Track feed usage over time to spot trends or anomalies early." },
  { icon: Cpu, title: "Custom Controllers", description: "Feeding controllers designed around your equipment and species." },
];

const flow = [
  { icon: UtensilsCrossed, label: "Feed Silo / Hopper" },
  { icon: Gauge, label: "Level Sensor" },
  { icon: Cpu, label: "Controller" },
  { icon: Settings2, label: "Feed Motor / Auger" },
  { icon: MonitorSmartphone, label: "Dashboard" },
];

const faqs = [
  { question: "Can the system identify individual animals?", answer: "Yes — RFID identification can be designed in so the system dispenses different diets or portions to different animals sharing the same feeding station." },
  { question: "What happens if the feed line jams?", answer: "Fault detection can flag a motor or dispensing issue and send an alert, rather than silently failing to feed." },
  { question: "Can I monitor feed levels remotely?", answer: "Yes — level sensors on hoppers or silos can be designed to report to a dashboard, with low-feed alerts configured to your schedule." },
];

const scope: ServiceScopeCopy = {
  "eyebrow": "Engineering Services",
  "heading": "What a Feeder Project Includes",
  "intro": "Feeders combine electronics, sensing and dispensing mechanics. We design the electronics and firmware, and scope the mechanical side with you.",
  "options": [
    {
      "title": "Feeder control PCB",
      "description": "Motor drive, sensing interfaces and power management designed around the dispensing hardware."
    },
    {
      "title": "Portion & dispensing firmware",
      "description": "Schedules, portion control, and jam or fault detection implemented in firmware."
    },
    {
      "title": "Feed-level & load sensing",
      "description": "Load-cell or level sensing integrated and calibrated for your hopper and feed type."
    },
    {
      "title": "RFID recognition (optional)",
      "description": "Animal identification for selective feeding, integrated with the controller."
    },
    {
      "title": "App & data integration",
      "description": "Feeding history and remote control through the device-to-app data path."
    }
  ],
  "stages": [
    "Discovery",
    "Architecture",
    "Schematic & PCB",
    "Firmware",
    "Prototype",
    "Testing",
    "Production preparation"
  ],
  "tradeoffsHeading": "Engineering trade-offs",
  "tradeoffs": [
    {
      "title": "Portion accuracy vs. hopper size",
      "description": "Larger hoppers hold more feed but need steadier sensing and calibration to keep portions consistent."
    },
    {
      "title": "Mains vs. battery power",
      "description": "Mains power allows continuous dispensing and sensing; battery operation limits motor duty and reporting."
    },
    {
      "title": "Local control vs. cloud",
      "description": "Scheduled feeding can run on the controller itself, with data synced to an app when connectivity is available."
    },
    {
      "title": "Mechanics & enclosure",
      "description": "Dispensing mechanics and enclosure are often designed with a mechanical partner or your team; we integrate the electronics with them."
    }
  ],
  "inquiryHeading": "Information that helps us scope a project",
  "inquiry": [
    "Animal type, count and feeding frequency",
    "Feed type and hopper capacity",
    "Power source available (mains or battery)",
    "Connectivity and app requirements",
    "Whether RFID identification is needed",
    "Target volume and timeline"
  ],
  "linksHeading": "Related pages and articles",
  "links": [
    {
      "label": "Pet device development",
      "href": "/pet-technology"
    },
    {
      "label": "Custom electronics & firmware",
      "href": "/custom-electronics"
    },
    {
      "label": "Livestock feeding monitoring",
      "href": "/livestock-technology"
    },
    {
      "label": "From prototype to production (article)",
      "href": "/blog/iot-hardware-development-process"
    },
    {
      "label": "Automatic feeding systems for cattle (article)",
      "href": "/blog/automatic-feeding-systems-cattle"
    }
  ],
  "note": "This section describes custom engineering services. Reference designs on our Projects page are concepts and prototypes, not products available to purchase."
};

export default function SmartFeedingPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Solutions", href: "/solutions" }, { label: "Smart Feeding" }]} />

      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8">
        <Eyebrow>Smart Feeding</Eyebrow>
        <h1 className="mt-3 break-words font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight text-[var(--ts-navy)] sm:text-5xl">Smart Pet Feeder & Feeding System Development</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ts-gray)]">
          We design automated feeding devices with schedules, portion
          control, sensors and remote monitoring for pets, livestock and
          multi-animal facilities.
        </p>
      </section>

      <PagePhoto name="rfid-feeder" locale="en" />

      {/* Flow diagram */}
      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-center rounded-3xl border border-[var(--ts-navy)]/8 bg-[var(--ts-dark-green)]/5 p-6 sm:p-8">
          {flow.map((step, i) => (
            <div key={step.label} className="flex w-full max-w-xs flex-col items-center">
              <div className="flex w-full items-center gap-3 rounded-xl border border-[var(--ts-navy)]/8 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(14,27,38,0.04)]">
                <step.icon className="h-4 w-4 shrink-0 text-[var(--ts-dark-green)]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[var(--ts-navy)]">{step.label}</span>
              </div>
              {i < flow.length - 1 && (
                <ArrowDown className="my-1.5 h-4 w-4 shrink-0 text-[var(--ts-green)]" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--ts-dark-green)]/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Capabilities</Eyebrow>
            <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-[var(--ts-navy)] sm:text-4xl">
              Feeding, automated and accountable
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <ServiceCard key={item.title} {...item} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[var(--ts-gray)]">
            These are custom engineering services, not off-the-shelf
            products. Dashboards, apps and alerts are developed per project,
            and the feeding controller on our Projects page is a reference
            design, not a field-tested deployment.
          </p>
        </div>
      </section>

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

      <ServiceScope id="feeder-scope" copy={scope} />

      <CTABanner
        heading="Need a Custom Feeding Controller?"
        description="We'll design hardware around your feed system, species and facility layout."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="View All Solutions"
        secondaryHref="/solutions"
      />
    </>
  );
}
