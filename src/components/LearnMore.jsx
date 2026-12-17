
const values = [
  {
    number: "01",
    title: "Precision",
    description: "Attention to detail in every engagement.",
    icon: "precision",
  },
  {
    number: "02",
    title: "Stewardship",
    description: "Responsible protection of clients' interests.",
    icon: "stewardship",
  },
  {
    number: "03",
    title: "Distinction",
    description: "Excellence in thought and execution.",
    icon: "distinction",
  },
  {
    number: "04",
    title: "Foresight",
    description: "Understanding tomorrow's challenges and opportunities.",
    icon: "foresight",
  },
  {
    number: "05",
    title: "Value Creation",
    description: "Delivering meaningful and lasting value.",
    icon: "value",
  },
];

function SectionIcon({ type, className = "h-7 w-7" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "vision":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      );
    case "mission":
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "precision":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" />
          <path d="m16 8 5-5" />
        </svg>
      );
    case "stewardship":
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="M8 12s2-3 4-3 4 3 4 3-2 3-4 3-4-3-4-3Z" />
        </svg>
      );
    case "distinction":
      return (
        <svg {...common}>
          <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
        </svg>
      );
    case "foresight":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      );
    case "value":
      return (
        <svg {...common}>
          <path d="M3 17 9 11l4 4 8-9" />
          <path d="M15 6h6v6" />
          <path d="M4 21h16" />
        </svg>
      );
    case "track":
      return (
        <svg {...common}>
          <path d="M8 6h13M8 12h13M8 18h13" />
          <path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" />
        </svg>
      );
    case "practice":
      return (
        <svg {...common}>
          <path d="M12 3 3 7l9 4 9-4-9-4Z" />
          <path d="m3 12 9 4 9-4M3 17l9 4 9-4" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 3v18M3 12h18" />
        </svg>
      );
  }
}

export default function LearnMore({ onBack, onNavigate }) {

  return (
    <main className="overflow-hidden bg-white text-slate-800">

         {/* Back to Home button */}
      <div className="bg-navy px-5 pt-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <button
            type="button"
            onClick={onBack}
            className="rounded border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            ← Back to Home
          </button>
        </div>
      </div>

      {/* HERO */}
      <section className="relative bg-navy px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full border border-white/10 sm:h-72 sm:w-72" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            About Shieldstone
          </p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
            Law with purpose.
            <span className="block text-blue-300">
              Excellence with distinction.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            The world is evolving, and so is the business of law.
            At Shieldstone Law Firm, we combine intelligent thinking,
            strategic foresight, and precise execution to resolve legal
            challenges, protect interests, and create lasting value.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            
<button
  type="button"
  onClick={() => onNavigate("booking")}
  className="inline-flex items-center justify-center gap-3 rounded bg-blue-600 px-7 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
>
  Book a Consultation
  <span aria-hidden="true">→</span>
</button>


            <a
              href="#our-values"
              className="inline-flex items-center justify-center rounded border border-white/30 px-7 py-3.5 font-semibold text-white transition duration-300 hover:border-white hover:bg-white/10"
            >
              Discover Our Values
            </a>
          </div>

          <div className="mt-14 border-t border-white/15 pt-6 sm:mt-20">
            <p className="text-sm leading-7 text-slate-300">
              Precision. Stewardship. Distinction. Foresight. Value Creation.
            </p>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      {/* <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
              <SectionIcon type="vision" className="h-7 w-7" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Our Aspiration
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
              Our Vision
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              To be among the 1% of distinguished law firms, shaping the
              future of legal practice through sparkling excellence,
              innovation and value creation.
            </p>
          </div>

          <div className="rounded-2xl bg-navy p-7 text-white transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-blue-300">
              <SectionIcon type="mission" className="h-7 w-7" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              Our Commitment
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Our Mission
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              To resolve legal challenges, protect interests and create
              value through intelligent thinking, precise execution and
              practical solutions.
            </p>
          </div>
        </div>
      </section> */}

      {/* CORE VALUES */}
      {/* <section id="our-values" className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              What Guides Us
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-5xl">
              Our Core Values
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              The principles that shape our decisions, define our
              standards, and guide every client engagement.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition duration-300 group-hover:bg-navy group-hover:text-white">
                    <SectionIcon type={value.icon} />
                  </div>

                  <span className="font-serif text-3xl text-slate-200 transition-colors group-hover:text-blue-200">
                    {value.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {value.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* TRACK RECORD */}
      <section id="track-record" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-2xl bg-slate-100 md:grid md:grid-cols-5">
            <div className="bg-navy p-8 text-white sm:p-10 md:col-span-2 lg:p-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                <SectionIcon type="track" className="h-7 w-7" />
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
                Accountability in Action
              </p>

              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                Our Track Record
              </h2>
            </div>

            <div className="p-8 sm:p-10 md:col-span-3 lg:p-12">
              <p className="text-lg leading-8 text-slate-700">
                Our work reflects a commitment to precision,
                responsibility and practical outcomes.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                Explore selected engagements to understand our approach
                to legal challenges, client interests and value creation.
              </p>

              <a
                href="/#track-record"
                className="mt-7 inline-flex items-center gap-3 font-semibold text-blue-700 transition duration-300 hover:gap-5 hover:text-blue-900"
              >
                Click for further details and selected engagements
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section id="practice" className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 p-8 sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-50" />

            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                  <SectionIcon type="practice" className="h-7 w-7" />
                </div>

                <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                  How We Can Help
                </p>

                <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
                  Explore Our Practice Areas
                </h2>

                <p className="mt-4 leading-8 text-slate-600">
                  Discover the legal services through which we help
                  individuals, businesses and institutions navigate
                  challenges and protect their interests.
                </p>
              </div>


<button
  type="button"
  onClick={() => onNavigate("practice")}
  className="inline-flex shrink-0 items-center justify-center gap-3 rounded bg-navy px-7 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-900 hover:shadow-lg"
>
  Explore Practice Areas
  <span aria-hidden="true">→</span>
</button>

           
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-navy px-5 py-16 text-center text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
            The Shieldstone Standard
          </p>

          <h2 className="mt-4 font-serif text-3xl font-bold sm:text-5xl">
            Practical solutions.
            <span className="mt-2 block text-blue-300">
              Lasting value.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-300">
            Let us help you navigate your legal challenges with
            clarity, precision and purpose.
          </p>

          <a
            href="/#booking"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded bg-blue-600 px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
          >
            Schedule a Consultation
            <span aria-hidden="true">→</span>
          </a>

          
        </div>
      </section>
    </main>
  );
}

