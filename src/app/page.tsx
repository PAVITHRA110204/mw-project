import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

const services = [
  {
    index: "01",
    title: "Glass stickering",
    summary:
      "Films cut to the glass you already have: privacy for rooms, a mark for the brand, and a clear edge so people see the pane before they walk into it.",
    points: [
      "Frosted, gradient, and tinted privacy films for cabins and meeting rooms",
      "Logos and patterns on partitions, shopfronts, and reception glass",
      "Safety manifestation dots and bands on clear glass",
      "Solar and UV films where glare or fading is the brief",
    ],
  },
  {
    index: "02",
    title: "Signage",
    summary:
      "Signs that name the building, direct the floor, and sit cleanly on doors, desks, and the street front. Indoor and outdoor, matched to the same artwork.",
    points: [
      "Reception logos, building identity, and directories",
      "Wayfinding for floors, rooms, lifts, and exits",
      "Door, desk, and room signs",
      "Vinyl lettering, acrylic, and panel signs",
      "External boards for the premises",
    ],
  },
  {
    index: "03",
    title: "Wallpaper",
    summary:
      "Walls finished as part of the same job: quiet textures in work rooms, and one stronger wall where the company should be seen.",
    points: [
      "Commercial wallcoverings for lobbies, rooms, and corridors",
      "Feature walls behind reception",
      "Printed murals sized to the actual wall",
      "Durable surfaces for busy circulation areas",
    ],
  },
] as const;

const spaces = [
  { name: "Offices", detail: "Cabins, meeting rooms, reception, and open floors." },
  { name: "Retail", detail: "Shopfront glass, window graphics, and interior walls." },
  { name: "Clinics", detail: "Privacy film, room signs, and calm wall finishes." },
  { name: "Hospitality", detail: "Guest corridors, restaurants, and branded feature walls." },
  { name: "Education", detail: "Wayfinding, glass safety film, and notice walls." },
  { name: "Fit-outs", detail: "Installed with the interior team, before handover." },
];

const steps = [
  {
    title: "Survey",
    text: "We measure glass, walls, and sign positions on site, including obstacles, light, and how people move.",
  },
  {
    title: "Samples",
    text: "Film, panel, and wallcovering samples are checked against the real light before anything is produced.",
  },
  {
    title: "Artwork",
    text: "Logos, wayfinding, and wall art are prepared to the measured sizes, with a proof before print.",
  },
  {
    title: "Install",
    text: "Films, signs, and wallpaper go in together. On a live floor, work can be scheduled after hours.",
  },
];

const also = [
  "Vinyl graphics",
  "Reception branding",
  "Safety marking",
  "Hoardings and site boards",
  "Meeting-room murals",
  "Directory updates",
];

export default function Home() {
  return (
    <div id="top">
      <Header />

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-brass">
              Glass · Signage · Wallpaper
            </p>
            <h1 className="mt-4 max-w-xl font-display text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl">
              The visual finish for corporate space.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
              MW Wraps surveys, produces, and installs glass stickering, signage,
              and wallpaper as one job — for offices and other commercial floors
              that need to look finished, not pieced together.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="bg-ink px-5 py-3 text-sm text-paper hover:bg-teal-deep">
                Plan a site visit
              </a>
              <a
                href="#services"
                className="border border-ink/20 px-5 py-3 text-sm hover:border-ink"
              >
                See the work
              </a>
            </div>
          </div>
          <MaterialBoard />
        </section>

        <section className="border-y border-line">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl font-display text-2xl leading-snug tracking-tight">
              One contractor for the glass, the signs, and the walls.
            </p>
            <p className="max-w-sm text-sm leading-6 text-muted">
              Corporate clients use us when the fit-out needs privacy film, wayfinding,
              and a reception wall specified together, then installed in sequence.
            </p>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-brass">Services</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">
              What we put on the building.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {services.map((service) => (
              <article
                key={service.title}
                className="grid gap-6 py-10 md:grid-cols-[7rem_1fr_1fr] md:gap-10"
              >
                <p className="font-display text-3xl text-teal">{service.index}</p>
                <div>
                  <h3 className="font-display text-3xl tracking-tight">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{service.summary}</p>
                </div>
                <ul className="space-y-3 text-sm leading-6">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">Also in the same scope</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {also.map((item) => (
                <li key={item} className="border border-line bg-panel px-3 py-2 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="spaces" className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-paper/50">Spaces</p>
                <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">
                  Floors that have to read clearly.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-paper/70">
                The same three finishes change with the building. A clinic needs privacy
                and room numbers. A shop needs the glass to sell. An office needs both,
                plus a wall that holds the name.
              </p>
            </div>

            <ul className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {spaces.map((space) => (
                <li key={space.name} className="bg-ink p-6">
                  <h3 className="font-display text-2xl">{space.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-paper/65">{space.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-10 border border-line bg-panel p-6 sm:p-10 lg:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-brass">A typical floor</p>
              <h2 className="mt-3 font-display text-4xl tracking-tight">
                Specified as one package.
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                Most office enquiries are not a single decal. They are the visual layer
                of a fit-out: glass that needs privacy, a route through the floor, and
                one wall that carries the company.
              </p>
            </div>
            <ol className="space-y-4 text-sm leading-6">
              <li className="border-b border-line pb-4">Cabin and meeting-room privacy film</li>
              <li className="border-b border-line pb-4">Reception logo, directory, and feature wall</li>
              <li className="border-b border-line pb-4">Room, floor, and exit wayfinding</li>
              <li>Wallpaper or a mural where the lobby needs weight</li>
            </ol>
          </div>
        </section>

        <section id="process" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <p className="text-xs uppercase tracking-[0.22em] text-brass">Process</p>
            <h2 className="mt-3 max-w-xl font-display text-4xl tracking-tight sm:text-5xl">
              Measured first. Installed once.
            </h2>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <p className="font-display text-4xl text-teal">0{index + 1}</p>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="border-t border-line bg-paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-brass">Contact</p>
              <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">
                Tell us the space.
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                Share the address, what has to change, and whether you need glass,
                signs, wallpaper, or the full floor. We reply with what a site visit
                should cover.
              </p>
              <dl className="mt-8 space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-muted">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                      {site.email}
                    </a>
                  </dd>
                </div>
                {site.phone ? (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-muted">Phone</dt>
                    <dd className="mt-1">
                      <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                    </dd>
                  </div>
                ) : null}
                {site.location ? (
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-muted">Location</dt>
                    <dd className="mt-1">{site.location}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            {site.name}
            <span className="text-ink/30"> · </span>
            Glass stickering, signage, and wallpaper
          </p>
          <a href="#top" className="hover:text-ink">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

function MaterialBoard() {
  return (
    <div className="relative mx-auto h-[440px] w-full max-w-md" aria-hidden="true">
      <div className="swatch-wall absolute top-0 right-2 h-52 w-[82%] shadow-[0_18px_40px_rgba(28,26,22,0.12)]">
        <p className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] text-ink/70">
          Wallpaper
        </p>
      </div>
      <div className="swatch-glass absolute top-28 left-0 h-52 w-[78%] shadow-[0_18px_40px_rgba(28,26,22,0.14)]">
        <div className="absolute inset-x-6 top-1/2 h-12 -translate-y-1/2 bg-white/40" />
        <p className="absolute bottom-4 left-5 font-display text-4xl text-teal-deep">MW</p>
        <p className="absolute right-4 bottom-5 text-[10px] uppercase tracking-[0.2em] text-teal-deep/80">
          Frosted film
        </p>
      </div>
      <div className="absolute right-0 bottom-0 w-[72%] bg-ink px-5 py-6 text-paper shadow-[0_18px_40px_rgba(28,26,22,0.22)]">
        <p className="text-[10px] uppercase tracking-[0.24em] text-paper/55">Signage</p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <p className="font-display text-5xl leading-none">L2</p>
          <p className="text-right text-sm leading-tight">
            Meeting
            <br />
            rooms →
          </p>
        </div>
        <div className="mt-4 h-0.5 w-10 bg-signal" />
      </div>
    </div>
  );
}
