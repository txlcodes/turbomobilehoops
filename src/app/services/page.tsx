import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, services, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.services.title,
  description: site.pageMeta.services.description,
};

const DETAILS: Record<string, string[]> = {
  "Birthday Parties": [
    "Set up in your backyard, driveway or a park",
    "Full-size hoops kids actually compete over",
    "Great alternative to another bounce house",
    "We deliver, set up & pick up",
  ],
  "School & Field Day Events": [
    "A favorite station for shootout contests",
    "Handles nonstop use across multiple classes",
    "Height-adjustable for different grade levels",
    "Easy for staff to supervise",
  ],
  "Daycare & Summer Camps": [
    "Keeps campers active all day long",
    "Simple to rotate as a scheduled station",
    "Built to hold up to repeated use",
    "Safe, supervised setup",
  ],
  "Church & Youth Nights": [
    "Sets up right on your lot or gym parking area",
    "Brings real energy to youth nights",
    "Great for community outreach events",
    "Books fast on weekend evenings",
  ],
  "Block Parties & Vendor Events": [
    "A crowd-drawing activity for festivals",
    "Keeps kids and adults engaged for hours",
    "Works alongside food trucks & vendor booths",
    "Flexible setup for any lot size",
  ],
  "Teen Events & Clubs": [
    "Real competition, nonstop action",
    "Great fit for teen nights & club events",
    "Height-adjustable for older players",
    "Keeps the whole event moving",
  ],
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Events we cover"
        title="Real hoops for every kind of event."
        desc="Birthday parties, school and field day events, daycare and summer camps, church and youth nights, block parties and vendor events — we deliver, set up and pick up."
      />

      <section className="container-x py-16 md:py-20">
        <div className="space-y-16">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-72 overflow-hidden rounded-lg md:h-80">
                  <Image src={s.img} alt={s.title} fill className="object-cover" />
                </div>
                <div>
                  <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-bark">{s.desc}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {(DETAILS[s.title] || []).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm font-semibold text-char">
                        <Check size={16} className="mt-0.5 shrink-0 text-ember" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.phoneHref}
                    className="bg-grad mt-6 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-bold text-white shadow-lg shadow-ember/25 transition-transform hover:scale-[1.03]"
                  >
                    <Phone size={15} /> Ask about {s.title.toLowerCase()}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">How it works</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              From booking to ball up.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div>
                  <span className="font-display text-5xl font-bold text-sand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
