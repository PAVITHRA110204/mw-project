import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { IntroOverlay } from "@/components/IntroOverlay";
import { Projects } from "@/components/Projects";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { industries, partnerSlots, reasons, steps, testimonials } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div id="top">
      <IntroOverlay />
      <Header />

      <main>
        <section className="relative min-h-screen overflow-hidden border-b border-line bg-[#f3ecde] text-ink">
          <Image
            src="/hero-bg.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#f6f0e4]/85 via-[#f6f0e4]/35 to-transparent"
          />
          <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 pt-32 pb-16 sm:px-10 sm:pb-24">
            <p className="text-[12px] font-medium tracking-[0.18em] text-ink/70 uppercase">MW Wraps</p>
            <h1 className="mt-4 max-w-4xl font-display text-[2.5rem] leading-[1.04] font-light tracking-[-0.04em] text-ink sm:text-[3.5rem] lg:text-[4rem]">
              Transforming Workspaces.
              <span className="mt-1 block">Elevating Businesses.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.48] font-normal tracking-[-0.01em] text-ink/80 sm:text-[1.1875rem]">
              Complete corporate interior, branding and workspace solutions under one roof.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="bg-ink px-6 py-3.5 text-[12px] font-semibold tracking-[0.12em] text-panel uppercase transition-colors hover:bg-ink-soft"
              >
                Explore Our Work
              </a>
              <a
                href="#contact"
                className="border border-ink/30 px-6 py-3.5 text-[12px] font-semibold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-ink/5"
              >
                Get a Quote
              </a>
            </div>
          </div>
        </section>

        <ServicesShowcase />

        <section id="about" className="border-y border-line bg-paper">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:py-28">
            <div>
              <span className="mb-4 block h-0.5 w-10 bg-ink" />
              <p className="text-[12px] font-medium tracking-[0.16em] text-muted uppercase">About MW</p>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.08] font-light tracking-[-0.035em] sm:text-[2.75rem] lg:text-[3.5rem]">
                One team for the full workplace finish.
              </h2>
            </div>
            <div className="max-w-xl space-y-8 text-[15px] leading-[1.55] text-muted">
              <p>
                MW Wraps is a corporate workspace studio. We take on the visual and interior layer of a
                fit-out: glass frosting and branding, signage, wall graphics, partitions, fabrication, and
                the identity that ties them together.
              </p>
              <div className="border-l-2 border-ink/25 pl-5">
                <h3 className="font-display text-[1.3rem] leading-[1.25] font-normal tracking-[-0.02em] text-ink">
                  Our approach
                </h3>
                <p className="mt-2">
                  Every job starts on site. We measure the glass, walls, and sign positions, then design
                  the finish around how people actually use the floor. Samples and artwork are approved
                  before production, so the installed result matches the quote.
                </p>
              </div>
              <div className="border-l-2 border-ink/25 pl-5">
                <h3 className="font-display text-[1.3rem] leading-[1.25] font-normal tracking-[-0.02em] text-ink">
                  Specialist vendors, one coordinator
                </h3>
                <p className="mt-2">
                  Film, acrylic, lighting, wallcovering, and fabrication each need a specialist. MW
                  coordinates those vendors under one schedule and one point of contact, so the client is
                  not managing five separate contractors for a single workspace.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="bg-paper-alt px-6 py-20 sm:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Featured projects"
              title="Installed work, ready for your photographs."
              text="These cards are placeholders. Replace them with completed installations, before-and-after photos, and the categories you want clients to browse."
            />
            <div className="mt-10">
              <Projects />
            </div>
          </div>
        </section>

        <section id="industries" className="bg-ink text-panel">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
            <SectionIntro
              eyebrow="Industries we serve"
              title="Spaces that have to work on day one."
              light
            />
            <ul className="mt-12 grid gap-px bg-panel/12 sm:grid-cols-2 lg:grid-cols-5">
              {industries.map((industry) => (
                <li key={industry.title} className="bg-ink-soft p-6 transition-colors hover:bg-[#2c2b28]">
                  <h3 className="font-display text-[1.25rem] leading-[1.22] font-normal tracking-[-0.02em]">
                    {industry.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.5] text-panel/70">{industry.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="process" className="bg-paper px-6 py-20 sm:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionIntro eyebrow="How we work" title="From the first visit to handover." />
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((step, index) => (
                <li key={step.title} className="border-t-2 border-ink/80 pt-5">
                  <p className="font-display text-[2rem] leading-none font-light tracking-[-0.03em] text-ink">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-display text-[1.2rem] leading-[1.25] font-normal tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="why" className="border-y border-line bg-paper-alt">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
            <div>
              <p className="text-[12px] font-medium tracking-[0.16em] text-muted uppercase">Why choose us</p>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.08] font-light tracking-[-0.035em] sm:text-[2.75rem] lg:text-[3.25rem]">
                A single brief. A finished floor.
              </h2>
            </div>
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-center gap-4 py-4">
                  <span className="h-2 w-2 shrink-0 bg-ink" />
                  <span className="font-display text-[1.15rem] leading-[1.35] font-normal tracking-[-0.02em] text-ink">
                    {reason}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="clients" className="bg-paper px-6 py-20 sm:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Clients and partners"
              title="Room for real feedback and real logos."
              text="Add only genuine testimonials and partner logos, and only with permission. The cards below are empty samples."
            />
            <ul className="mt-10 grid gap-3 sm:grid-cols-5">
              {partnerSlots.map((slot, index) => (
                <li
                  key={`${slot}-${index}`}
                  className="grid h-20 place-items-center border border-dashed border-ink/20 bg-panel text-[11px] font-medium tracking-[0.16em] text-muted uppercase"
                >
                  {slot}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {testimonials.map((item, index) => {
                const darkCard = index === 1;
                return (
                  <figure
                    key={index}
                    className={`p-6 ${darkCard
                      ? "bg-ink-soft text-panel"
                      : "border border-line bg-panel text-ink"
                      }`}
                  >
                    <blockquote className="text-[15px] leading-[1.55]">{item.quote}</blockquote>
                    <figcaption
                      className={`mt-5 text-sm leading-relaxed ${darkCard ? "text-panel/65" : "text-muted"
                        }`}
                    >
                      <span className={`font-medium ${darkCard ? "text-panel" : "text-ink"}`}>
                        {item.name}
                      </span>
                      <span> · {item.role}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-line bg-paper-alt">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
            <div>
              <p className="text-[12px] font-medium tracking-[0.16em] text-muted uppercase">Contact</p>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.08] font-light tracking-[-0.035em] sm:text-[2.75rem] lg:text-[3.5rem]">
                Get a quote.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.55] text-muted">
                Tell us the service and the site. These contact details are placeholders — update them
                in the site file when you are ready.
              </p>
              <dl className="mt-8 space-y-5 text-[15px]">
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">WhatsApp</dt>
                  <dd className="mt-1">
                    <a
                      href={site.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                    >
                      Message on WhatsApp
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={`tel:${site.phoneHref}`} className="underline underline-offset-4">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">Location</dt>
                  <dd className="mt-1">{site.location}</dd>
                </div>
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="bg-ink text-panel/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="font-display text-[13px] font-semibold tracking-[0.16em] text-panel uppercase">
            {site.name}
          </p>
          <a
            href="#top"
            className="text-[12px] font-medium tracking-[0.12em] uppercase transition-colors hover:text-panel"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`text-[12px] font-medium tracking-[0.16em] uppercase ${light ? "text-panel/60" : "text-muted"}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-[2rem] leading-[1.08] font-light tracking-[-0.035em] sm:text-[2.75rem] lg:text-[3.5rem]">
        {title}
      </h2>
      {text ? (
        <p className={`mt-5 max-w-xl text-[15px] leading-[1.5] ${light ? "text-panel/75" : "text-muted"}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
