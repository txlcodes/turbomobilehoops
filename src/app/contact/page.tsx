import type { Metadata } from "next";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site, areas, mapTitle, mapEmbedSrc } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.contact.title,
  description: site.pageMeta.contact.description,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Got an event? Let's book it."
        desc="Call, text, or send the form with your event date and location — whichever is easiest. We'll confirm availability and get your hoops locked in."
      />

      <section className="container-x py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  label: "Call or text",
                  value: site.phone,
                  href: site.phoneHref,
                },
                {
                  icon: MapPin,
                  label: "Service Area",
                  value: site.address,
                },
                { icon: Clock, label: "Hours", value: site.hours },
                { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
              ].map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-lg border border-sand bg-cream p-5"
                >
                  <span className="bg-grad grid h-11 w-11 shrink-0 place-items-center rounded-lg text-white">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-bark/60">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="mt-0.5 block font-bold text-char hover:text-ember"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-bold text-char">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="rounded-lg border border-sand bg-cream p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-bark/60">
                  Service area
                </p>
                <p className="mt-2 text-sm leading-relaxed text-bark">
                  {areas.join(" · ")} and surrounding Greater Baton Rouge communities.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="rounded-lg border border-sand bg-cream p-6 shadow-lg md:p-8">
              <h2 className="text-2xl font-bold">Book your date</h2>
              <p className="mb-6 mt-2 text-sm text-bark">
                Send your event date, location and event type — we&apos;ll confirm availability and
                call you back to lock it in.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>

        {/* map embed */}
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-lg border border-sand shadow-md">
            <iframe
              title={mapTitle()}
              src={mapEmbedSrc()}
              className="h-[22rem] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
