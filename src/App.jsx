import { useState } from "react";
import Header from "./components/Header.jsx";
import Booking from "./components/Booking.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import { firm, practiceAreas } from "./config.js";
import LearnMore from "./components/LearnMore.jsx";

import {
  ArrowUpRight,
  Scale,
  Mail,
  Phone,
  ShieldCheck,
  Handshake,
  Landmark,
  FileText,
  Building2,
  House,
  Wallet,
  Vote,
  PiggyBank,
  Shield,
  Globe,
  Globe2,
  Copyright,
  Cpu,
  BriefcaseBusiness,
  MapPin,
} from "lucide-react";

import aboutImage from "./images/about.PNG";
import laaw01Image from "./images/laaw01.png";
import meImage from "./images/me.png";

const heading = "font-serif text-3xl sm:text-4xl";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [showLearnMore, setShowLearnMore] = useState(false);

  function handleLearnMoreNavigation(sectionId) {
    setShowLearnMore(false);

    // Wait for the homepage to render before scrolling.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    });
  }

  //  TEAM PART
  const teamMembers = [
    {
      id: 1,
      name: "Misheal Arinze",
      role: "Lead counsel",
      qualifications: "Legal Practitioner",
      photo: laaw01Image,
    },
    {
      id: 2,
      name: "Lavable Consult",
      role: "Management Associate",
      qualifications: "Legal Practitioner",
      photo: aboutImage,
    },
    {
      id: 3,
      name: "Salvation Maduka",
      role: "Information & Technology",
      qualifications: "software engineer",
      photo: meImage,
    },
    // {
    //   id: 4,
    //   name: "Emeka Nwosu",
    //   role: "Litigation Counsel",
    //   qualifications: "LL.B., BL",
    // },
    // {
    //   id: 5,
    //   name: "Adaobi James",
    //   role: "Legal Research Associate",
    //   qualifications: "LL.B., Legal Research",
    // },
  ];

  if (showLearnMore) {
    return (
      <LearnMore
        onBack={() => setShowLearnMore(false)}
        onNavigate={handleLearnMoreNavigation}
      />
    );
  }

  return (
    <div className="bg-cream text-navy">
      <Header open={menuOpen} setOpen={setMenuOpen} />
      <main>
        {/* added new */}

        <section
          id="home"
          className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-navy px-5 py-24 text-center text-white sm:min-h-[85vh] sm:px-8 sm:py-32 lg:min-h-screen lg:px-16"
          style={{
            backgroundImage: `url(${aboutImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-navy/80 sm:bg-navy/75" />

          {/* Hero content */}
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center">
            <h1 className="hero-title max-w-full text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
              SHIELDSTONE
            </h1>

            <p className="mt-7 max-w-full italic font-serif text-base font-medium leading-relaxed tracking-[0.25em] text-slate-100 sm:text-xl md:text-2xl">
              Law Firm, Nigeria, Africa
            </p>

            <section className="px-5 py-5 text-center sm:px-8 sm:py-20">
              <h2 className="font-serif text-2xl font-bold uppercase tracking-widest text-slate-400 sm:text-3xl md:text-4xl">
                Our Core Values
              </h2>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 sm:gap-x-5">
                {["Stewardship", "Distinction", "Value Creation"].map(
                  (value, index) => (
                    <div
                      key={value}
                      className="flex items-center gap-x-3 sm:gap-x-5"
                    >
                      <p className="text-sm font-semibold uppercase tracking-wider text-slate-350 transition-colors duration-300 hover:text-blue-600 sm:text-base md:text-lg">
                        {value}
                      </p>

                      {index < 2 && (
                        <span
                          aria-hidden="true"
                          className="font-serif text-lg font-bold text-blue-600 sm:text-xl"
                        >
                          ||
                        </span>
                      )}
                    </div>
                  ),
                )}
              </div>
            </section>

            {/* Main CTA */}
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="mt-9 inline-flex items-center justify-center rounded-md bg-blue-600 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-navy sm:px-9 sm:text-base"
            >
              Book a Consultation
            </a>

            {/* Animated navigation inside hero */}
            <div
              id="hero-navigation"
              aria-hidden={!menuOpen}
              className={`grid w-full transition-[grid-template-rows,opacity,margin] duration-500 ease-in-out ${
                menuOpen
                  ? "mt-8 grid-rows-[1fr] opacity-100"
                  : "mt-0 grid-rows-[0fr] opacity-0"
              }`}
            >
              <nav className="flex min-h-0 flex-wrap items-center justify-center gap-3 overflow-hidden">
                {[
                  // ["Home", "#home"],
                  ["About", "#about"],
                  ["Practice Areas", "#practice"],
                  ["Our Team", "#team"],
                  ["Contact", "#contact"],
                ].map(([label, href], index) => (
                  <a
                    key={href}
                    href={href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      transitionDelay: menuOpen ? `${index * 60}ms` : "0ms",
                    }}
                    className={`rounded-md border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:border-blue-400 hover:bg-blue-600 hover:text-white sm:px-6 sm:text-sm ${
                      menuOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-3 opacity-0"
                    }`}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="mx-auto max-w-[1600px] px-4 py-12 sm:px-5 sm:py-16 lg:px-8 lg:py-20"
        >
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-stretch md:gap-10 lg:gap-14">
            {/* About Image */}
            <div className="flex w-full items-center justify-center md:w-1/2">
              <img
                src={laaw01Image}
                alt="Shieldstone Law Firm"
                className="block h-auto max-h-[600px] w-full object-contain"
              />
            </div>

            {/* About Text */}
            <div className="flex w-full flex-col justify-center md:w-1/2">
              <h2 className={`${heading} mb-5 text-3xl font-bold sm:text-4xl`}>
                About <span className="text-blue-500">{firm.name}</span>
              </h2>

              <p className="text-justify text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                The world is evolving, and so is the business of law.
                Shieldstone Law Firm is built on the understanding that law is
                not merely about resolving disputes, but also about dispute
                avoidance, protecting interests, enabling enterprise, growth and
                creating value. We remain open to providing legal services
                across diverse areas of practice, serving individuals,
                businesses, founders, funds, investors and institutions,
                associations, societies, governments and nations. Our outlook is
                expansive, embracing basic and advanced industries. To know more
                on practice areas,{" "}
                <a href="#practice" className="text-blue-500 font-bold">
                  click here.
                </a>{" "}
                We approach every engagement with complete attention, precision,
                strategic thinking and a clear understanding of our clients'
                objectives. At Shieldstone, our purpose is simple: to resolve
                legal challenges and deliver practical solutions that create
                lasting value.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowLearnMore(true)}
                  className="rounded bg-navy px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-900 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 cursor-pointer"
                >
                  Learn More About Us
                </button>
              </div>
            </div>
          </div>
          <div className="text-blue-500 text-4xl">
            <hr />
          </div>
        </section>

        {/* VISION & MISSION */}
        <section className="bg-slate-50 px-5 py-20 sm:px-8 sm:py-24 lg:px-16">
          <div className="mx-auto max-w-7xl">
            {/* Section heading */}
            <div className="mb-12 text-center sm:mb-16">
              <h2 className="mt-3 font-serif text-3xl font-bold text-slate-900 sm:text-4xl md:text-5xl">
                Guided by Vision. Driven by Purpose.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Our commitment to excellence, innovation, and practical legal
                solutions defines how we serve our clients and shape the future
                of legal practice.
              </p>
            </div>

            {/* Vision and Mission cards */}
            <div className="flex flex-col gap-7 md:flex-row md:items-stretch md:gap-8">
              {/* Vision card */}
              <div className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl sm:p-10">
                <div className="absolute left-0 top-0 h-1.5 w-full bg-blue-700" />

                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors duration-300 group-hover:bg-blue-700 group-hover:text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                  Our Aspiration
                </p>

                <h3 className="mt-3 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
                  Our Vision
                </h3>

                <p className="mt-5 flex-1 text-base leading-8 text-slate-600 sm:text-lg">
                  To be among the 1% of distinguished law firms, shaping the
                  future of legal practice through sparkling excellence,
                  innovation and value creation.
                </p>

                <div className="mt-8 h-px w-full bg-slate-100" />

                <p className="mt-5 text-sm font-semibold tracking-wide text-blue-800">
                  Excellence · Innovation · Value Creation
                </p>
              </div>

              {/* Mission card */}
              <div className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl bg-navy p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-10">
                <div className="absolute left-0 top-0 h-1.5 w-full bg-blue-400" />

                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-blue-300 transition-colors duration-300 group-hover:bg-blue-500 group-hover:text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m8 12 3 3 5-6" />
                  </svg>
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                  Our Commitment
                </p>

                <h3 className="mt-3 font-serif text-2xl font-bold text-white sm:text-3xl">
                  Our Mission
                </h3>

                <p className="mt-5 flex-1 text-base leading-8 text-slate-200 sm:text-lg">
                  To resolve legal challenges, protect interests and create
                  value through intelligent thinking, precise execution and
                  practical solutions.
                </p>

                <div className="mt-8 h-px w-full bg-white/15" />

                <p className="mt-5 text-sm font-semibold tracking-wide text-blue-300">
                  Intelligence · Precision · Practical Solutions
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRACTICE AREAS */}
        <section
          id="practice"
          className="relative overflow-hidden bg-slate-50 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-24 h-72 w-72 rounded-full bg-slate-200/70 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            {/* Section heading */}
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700 shadow-sm">
                <Scale size={16} />
                Legal Excellence
              </span>

              <h2
                className={`${heading} mt-5 font-bold leading-tight text-navy`}
              >
                Our Practice Areas
                <span className="mt-2 italic block text-blue-600">
                  Strategic Advice = Practical Solution.
                </span>
              </h2>

              <p className="text-2xl font-san-serif">
                We handle legal aspects of the following...
              </p>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-blue-600" />
            </div>

            {/* Practice cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {practiceAreas.map((area, index) => {
    
                const icons = [
                  ArrowUpRight,
                  MapPin,
                  Mail,
                  Scale,
                  ShieldCheck,
                  Handshake,
                  Landmark,
                  FileText,
                  Building2,
                  House,
                  Wallet,
                  Vote,
                  PiggyBank,
                  Shield,
                  Globe,
                  Globe2,
                  Copyright,
                  Cpu,
                  Landmark,
                  BriefcaseBusiness,
                ];

                const Icon = icons[index % icons.length];

                return (
                  <article
                    key={area.title}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl sm:p-8"
                    style={{
                      animation: "practiceFadeUp 600ms ease-out both",
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    {/* Decorative corner accent */}
                    <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-blue-50 transition-colors duration-300 group-hover:bg-blue-100" />

                    <div className="relative flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-blue-300 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                        <Icon size={28} strokeWidth={1.7} />
                      </div>

                      <span className="font-serif text-3xl font-bold text-slate-200 transition-colors duration-300 group-hover:text-blue-200">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold leading-snug text-navy transition-colors duration-300 group-hover:text-blue-700 sm:text-2xl">
                      {area.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 sm:text-base">
                      {area.text}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Shieldstone Law
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-navy transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full" />
                  </article>
                );
              })}
            </div>

            {/* Closing message */}
            <div className="mt-14 text-center">
              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                Have a legal matter that requires attention?
              </p>

              <a
                href="#booking"
                className="mt-4 inline-flex items-center justify-center gap-3 rounded-lg bg-navy px-7 py-3.5 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                Book a Consultation
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <style>{`
    @keyframes practiceFadeUp {
      from {
        opacity: 0;
        transform: translateY(18px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #practice article {
        animation: none !important;
        transition: none !important;
      }
    }
  `}</style>
        </section>

        {/* TEAM SECTION */}

        <section
          id="team"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20"
        >
          <div className="mb-10 text-center">
            <h2
              className={`${heading} font-sans text-4xl font-bold text-blue-500`}
            >
              Our Team
            </h2>

            <p className="mt-3 font-sans text-lg text-slate-600 sm:text-xl">
              Meet the professionals committed to building{" "}
              <span className="font-bold text-blue-500">Shieldstone</span> Law
              Firm.
            </p>
          </div>

          <div className="team-carousel overflow-hidden">
            <div className="team-track flex w-max gap-5 sm:gap-6">
              {[...teamMembers, ...teamMembers].map((member, index) => (
                <div
                  key={`${member.id}-${index}`}
                  className="w-[240px] shrink-0 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:w-[290px] sm:p-6"
                >
                  {/* Responsive Circular Profile Photo */}
                  <div className="mx-auto aspect-square w-28 overflow-hidden rounded-full bg-slate-100 sm:w-36 md:w-40">
                    <img
                      src={member.photo}
                      alt={`${member.name} - ${member.role}`}
                      loading="lazy"
                      className="h-full w-full rounded-full object-cover object-top transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-5 break-words font-sans text-lg font-bold text-blue-500 sm:text-xl">
                    {member.name}
                  </h3>

                  <p className="mt-2 break-words font-semibold text-slate-800">
                    {member.role}
                  </p>

                  <p className="mt-2 break-words text-sm leading-6 text-slate-600">
                    {member.qualifications}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 pt-10 font-sans text-lg text-slate-600 sm:text-xl">
            To meet with our legal team, Click -{" "}
            <a
              href={`https://wa.me/${firm.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                "Hello shieldstone group, i would like to know more about your legal team and structure",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-2xl font-bold text-blue-500 transition-all duration-300 hover:scale-105 hover:text-blue-700 hover:underline sm:text-3xl"
            >
              REQUEST LEGAL TEAM
            </a>
          </p>
        </section>

        <Booking />
      </main>

      <footer
        id="contact"
        className="relative overflow-hidden bg-navy px-5 pb-8 pt-14 text-slate-300 sm:px-8 sm:pt-16 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          {/* Main footer layout */}
          <div className="flex flex-col gap-10 border-b border-white/15 pb-10 md:flex-row md:items-start md:justify-between md:gap-12">
            {/* Firm introduction */}
            <div className="max-w-md">
              <a
                href="#home"
                className="inline-block font-serif text-2xl font-bold tracking-wide text-white transition-colors hover:text-blue-300 sm:text-3xl"
              >
                {firm.name}
              </a>

              <div className="mt-5 h-1 w-14 rounded-full bg-blue-500" />

              <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
                Providing thoughtful legal guidance, strategic representation,
                and practical solutions that protect interests and create
                lasting value.
              </p>

              {/* Social media links */}
              <div className="mt-7">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
                  Connect with us
                </h3>

                <div className="mt-4 flex flex-wrap gap-3">
                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/YOUR_PAGE"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our Facebook page"
                    title="Facebook"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                  >
                    <span className="text-xl font-bold">f</span>
                  </a>

                  {/* X */}
                  <a
                    href="https://x.com/YOUR_HANDLE"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our X profile"
                    title="X"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-navy"
                  >
                    𝕏
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/company/YOUR_PAGE"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our LinkedIn page"
                    title="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                  >
                    <span className="text-sm font-extrabold">in</span>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${firm.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    title="WhatsApp"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-green-500 hover:bg-green-600 hover:text-white"
                  >
                    <span className="text-lg font-bold">☏</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact information */}
            <div className="min-w-0 md:max-w-sm">
              <h3 className="text-lg font-semibold text-white">
                Contact Information
              </h3>

              <div className="mt-6 space-y-5">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-blue-400" />
                  <p className="break-words text-sm leading-7">
                    {firm.address}
                  </p>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <Mail size={20} className="mt-1 shrink-0 text-blue-400" />
                  <a
                    href={`mailto:${firm.email}`}
                    className="break-all text-sm transition-colors hover:text-blue-300"
                  >
                    {firm.email}
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <Phone size={20} className="mt-1 shrink-0 text-blue-400" />
                  <a
                    href={`tel:${firm.phone.replace(/\s/g, "")}`}
                    className="text-sm transition-colors hover:text-blue-300"
                  >
                    {firm.phone}
                  </a>
                </div>
              </div>

              {/* Quick navigation */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
                  Quick Links
                </h3>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
                  <a
                    href="#home"
                    className="transition-colors hover:text-blue-300"
                  >
                    Home
                  </a>

                  <a
                    href="#about"
                    className="transition-colors hover:text-blue-300"
                  >
                    About Us
                  </a>

                  <a
                    href="#practice"
                    className="transition-colors hover:text-blue-300"
                  >
                    Practice Areas
                  </a>

                  <a
                    href="#booking"
                    className="inline-flex items-center gap-1 transition-colors hover:text-blue-300"
                  >
                    Book Consultation
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Legal disclaimer and copyright */}
          <div className="flex flex-col gap-4 pt-6 text-xs leading-6 text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="max-w-3xl">
              Information on this website is for general informational purposes
              only and does not constitute legal advice or create a
              lawyer-client relationship.
            </p>

            <p className="shrink-0">
              © {new Date().getFullYear()} {firm.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
