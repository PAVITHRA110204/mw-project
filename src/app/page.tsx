import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { IndustriesCarousel } from "@/components/IndustriesCarousel";
import { IntroOverlay } from "@/components/IntroOverlay";
import { Projects } from "@/components/Projects";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { WhyMwAccordion } from "@/components/WhyMwAccordion";
import { steps } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div id="top">
      <IntroOverlay />
      <Header />

      <main>
        <section className="relative min-h-screen overflow-hidden border-b border-line bg-panel text-ink">
          <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-28 pb-16 text-center sm:px-10 sm:pt-32 sm:pb-20">
            <p className="text-[12px] font-medium tracking-[0.18em] text-ink/70 uppercase">MW</p>
            <h1 className="mx-auto mt-4 max-w-4xl font-display text-[2.15rem] leading-[1.04] font-light tracking-[-0.04em] text-ink sm:text-[3.5rem] lg:text-[4rem]">
              Integrated Solutions.
              <span className="mt-1 block">Elevated spaces.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-[1.48] font-normal tracking-[-0.01em] text-ink/80 sm:text-[1.1875rem]">
              Complete corporate interior, branding and workspace solutions under one roof.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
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

            <div className="mt-10 w-full max-w-3xl sm:mt-12">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-panel/15 bg-ink shadow-[0_24px_64px_rgba(0,0,0,0.4)]">
                {site.heroVideo ? (
                  <video
                    src={site.heroVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <Image
                      src="/service-glass.jpg"
                      alt="MW Wraps workspace showreel preview"
                      fill
                      sizes="(min-width: 768px) 768px, 100vw"
                      className="object-cover object-center opacity-45"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/85 via-[#141311]/45 to-[#141311]/35" />
                    <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-panel">
                      <span className="grid h-14 w-14 place-items-center rounded-full border border-panel/35 bg-panel/15 backdrop-blur-sm">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                          <path d="M5.5 3.75L14 9l-8.5 5.25V3.75z" fill="currentColor" />
                        </svg>
                      </span>
                      <p className="mt-4 font-display text-lg font-normal tracking-[-0.02em] sm:text-xl">
                        Workspace Showreel
                      </p>
                      <p className="mt-1 text-xs tracking-[0.14em] text-panel/65 uppercase">
                        Video placeholder — add MP4 in public/ &amp; site.heroVideo
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <ServicesShowcase />


        <section id="projects" className="bg-panel py-20 text-ink lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <div className="border-b border-line pb-6">
              <h2 className="font-display text-[2.15rem] leading-[1.05] font-light tracking-[-0.03em] text-ink sm:text-[3rem] lg:text-[3.6rem]">
                Spaces Transformed
              </h2>
              <p className="mt-3 max-w-[56ch] font-display text-[1.2rem] leading-[1.45] font-light tracking-[-0.015em] text-ink sm:text-[1.4rem]" >
                Every transformation reflects our commitment to quality and detail.
              </p>
            </div>
          </div>
          <div className="mt-10">
            <Projects />
          </div>
        </section>

        <section id="process" className="bg-ink px-6 py-24 text-panel sm:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="border-b border-panel/80 pb-8 sm:pb-6">
              <h2 className="font-display text-[2.15rem] leading-[1.05] font-light tracking-[-0.035em] text-panel sm:text-[3rem] lg:text-[3.6rem]">
                Our Process
              </h2>
              <p className="mt-3 font-display text-[1.2rem] leading-[1.45] font-light tracking-[-0.015em] text-panel sm:text-[1.4rem]">
                A clear approach to transforming ideas into reality
              </p>
            </div>

            <ol className="mt-12">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  style={{ top: `${74 + index * 96}px` }}
                  className="sticky bg-ink py-10 sm:py-14 lg:py-16"
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-8">
                    <div className="md:col-span-2">
                      <span className="font-display text-[2rem] leading-none font-normal tracking-[-0.03em] text-panel sm:text-[2.75rem]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="md:col-span-5">
                      <h3 className="font-display text-[1.5rem] leading-[1.1] font-normal tracking-[-0.025em] text-panel sm:text-[1.85rem] lg:text-[2.1rem]">
                        {step.title}
                      </h3>
                    </div>

                    <div className="md:col-span-5">
                      <p className="font-sans text-[16px] leading-[1.65] text-panel/85 sm:text-[18px] lg:text-[19px]">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="why" className="border-y border-line bg-panel text-ink">
          <WhyMwAccordion />
        </section>

        <section id="about" className="flex min-h-screen flex-col justify-center border-y border-panel/15 bg-ink px-6 py-20 text-panel sm:px-10 lg:py-24">
          <div className="mx-auto w-full max-w-7xl">
            <div className="border-b border-panel/20 pb-4">
              <h2 className="font-display text-[2.15rem] leading-[1.05] font-light tracking-[-0.03em] text-panel sm:text-[3rem] lg:text-[3.6rem]">
                About us
              </h2>
              <p className="mt-3 font-display text-[1.2rem] leading-[1.45] font-light tracking-[-0.015em] text-panel sm:text-[1.4rem]">
                The Vision and Values Behind MW
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-16">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/4.3] w-full max-w-[440px] overflow-hidden rounded-xl border border-panel/15 bg-panel/5">
                  <Image
                    src="/service-wallpaper.jpg"
                    alt="MW Wraps corporate workspace interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <h3 className="font-display text-[1.75rem] leading-[1.15] font-light tracking-[-0.025em] text-panel sm:text-[2.25rem] lg:text-[2.15rem]">
                  One team for the full workplace finish.
                </h3>
                <p className="font-sans text-[15px] leading-[1.7] text-panel/75">
                  MW Wraps is a corporate workspace studio. We take on the visual and interior layer of a
                  fit-out: glass frosting and branding, signage, wall graphics, partitions, fabrication, and
                  the identity that ties them together. From reception monoliths to quiet meeting rooms,
                  every surface is planned as part of one cohesive environment.
                </p>
                <p className="font-sans text-[15px] leading-[1.7] text-panel/75">
                  Every job starts on site. We measure the glass, walls, and sign positions, then design
                  the finish around how people actually use the floor. Samples and artwork are approved
                  before production, so the installed result matches the quote, timeline, and brand
                  standards without surprises.
                </p>
                <p className="font-sans text-[15px] leading-[1.7] text-panel/75">
                  Film, acrylic, lighting, wallcovering, and fabrication each need a specialist. MW
                  coordinates those vendors under one schedule and one point of contact, so the client is
                  not managing five separate contractors for a single workspace—delivering a clean,
                  ready-to-use floor on day one.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="client-logos" className="min-h-screen border-y border-line bg-panel px-6 pt-12 pb-20 text-ink sm:px-10 lg:pt-16 lg:pb-24">
          <div className="mx-auto w-full max-w-7xl">
            <div className="border-b border-line pb-6">
              <h2 className="font-display text-[2.15rem] leading-[1.05] font-light tracking-[-0.03em] text-ink sm:text-[3rem] lg:text-[3.6rem]">
                Our Clients
              </h2>
              <p className="mt-3 max-w-[56ch] font-display text-[1.2rem] leading-[1.45] font-light tracking-[-0.015em] text-ink sm:text-[1.4rem]">
                &ldquo;Thank you to our clients for their continued trust and partnership with us.&rdquo;
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-14">
              {[
                {
                  name: "Apex Corp",
                  icon: (
                    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
                      <path d="M16 4L28 26H4L16 4Z" stroke="currentColor" strokeWidth="2" />
                      <circle cx="16" cy="18" r="3" fill="currentColor" />
                    </svg>
                  ),
                },
                {
                  name: "NovaSoft",
                  icon: (
                    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
                      <rect x="5" y="5" width="10" height="10" fill="currentColor" />
                      <rect x="17" y="17" width="10" height="10" stroke="currentColor" strokeWidth="2" />
                      <path d="M17 5H27V15" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  ),
                },
                {
                  name: "Horizon Legal",
                  icon: (
                    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
                      <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" />
                      <path d="M5 16H27" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  ),
                },
                {
                  name: "Crestline",
                  icon: (
                    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
                      <path d="M4 22L12 10L18 18L23 12L28 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  name: "Aura Living",
                  icon: (
                    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
                      <rect x="6" y="6" width="20" height="20" rx="10" stroke="currentColor" strokeWidth="2" />
                      <circle cx="16" cy="16" r="4" fill="currentColor" />
                    </svg>
                  ),
                },
                {
                  name: "Zenith Group",
                  icon: (
                    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
                      <path d="M6 8H26L6 24H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
              ].map((client) => (
                <div
                  key={client.name}
                  className="group flex h-36 flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-panel p-6 transition-all duration-300 hover:border-ink hover:bg-ink hover:text-panel"
                >
                  <div className="text-ink/80 transition-colors group-hover:text-panel">
                    {client.icon}
                  </div>
                  <span className="font-display text-[1.15rem] font-normal tracking-[-0.015em] text-ink transition-colors group-hover:text-panel">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="industries" className="bg-ink py-20 text-panel lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <h2 className="font-display text-[2.15rem] leading-[1.05] font-light tracking-[-0.03em] text-panel sm:text-[3rem] lg:text-[3.6rem]">
              Industries We Serve
            </h2>
            <p className="mt-3 font-sans text-[14px] leading-[1.6] text-panel/70 sm:text-[15px]">
              Corporate offices, retail, healthcare, hospitality, education and commercial spaces.
            </p>
          </div>
          <IndustriesCarousel />
        </section>

        <section id="clients" className="flex min-h-screen flex-col justify-center bg-panel py-20 text-ink lg:py-24">
          <TestimonialsCarousel />
        </section>

        <section id="contact" className="border-t border-panel/15 bg-ink text-panel">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
            <div>
              <p className="text-[12px] font-medium tracking-[0.16em] text-panel/80 uppercase">Contact</p>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.08] font-light tracking-[-0.035em] sm:text-[2.75rem] lg:text-[3.5rem]">
                Get a quote.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.55] text-panel/85">
                Tell us the service and the site. Reach out by phone, WhatsApp, or email—or send your
                enquiry using the form.
              </p>
              <dl className="mt-8 space-y-5 text-[15px]">
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-panel/80 uppercase">WhatsApp</dt>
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
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-panel/80 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={`tel:${site.phoneHref}`} className="underline underline-offset-4">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-panel/80 uppercase">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-panel/80 uppercase">Location</dt>
                  <dd className="mt-1">{site.location}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-panel/80 uppercase">Working hours</dt>
                  <dd className="mt-1">{site.hours}</dd>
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
