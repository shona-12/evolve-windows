import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import WhyChooseFeatures from "./why-choose-features";

export const metadata: Metadata = {
  title: "About Evolve | uPVC Windows & Doors",
  description:
    "Discover Evolve's manufacturing expertise, thoughtful engineering and uPVC window and door solutions.",
};

const navigation = [
  ["About", "/about"],
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Products", "/#products"],
  ["Contact Us", "/#contact"],
];

const footerRoomLinks = [
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Bathroom",
  "Study Room",
  "Balcony",
];

const footerProductLinks = [
  { label: "Windows", href: "/#windows" },
  { label: "Doors", href: "/#doors" },
];

const reasons = [
  {
    title: "Strong Welded Joints",
    description:
      "Precision-welded corners provide strong frame connections and a clean finish.",
  },
  {
    title: "Reinforced Profiles",
    description:
      "Steel reinforcement supports frame strength, stability and durability.",
  },
  {
    title: "Weather Resistance",
    description:
      "Designed to withstand everyday exposure to sunlight, rain and changing weather conditions.",
  },
  {
    title: "Sound & Thermal Insulation",
    description:
      "Multi-chamber profiles and suitable glazing help reduce outside noise and maintain indoor comfort.",
  },
  {
    title: "Secure Locking Systems",
    description:
      "Practical locking mechanisms provide convenient operation and added security.",
  },
  {
    title: "Low Maintenance",
    description:
      "Easy-to-clean surfaces require minimal routine care.",
  },
  {
    title: "Custom Designs & Finishes",
    description:
      "Different sizes, configurations and finish options to suit your space.",
  },
  {
    title: "Professional Installation",
    description:
      "Careful fitting and finishing for proper alignment and smooth operation.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8F4F0] text-stone-900">
      <div className="bg-stone-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-2 text-center text-[10px] font-semibold leading-5 tracking-wide sm:text-xs">
          <span>UPVC Windows &amp; Doors</span>
          <span aria-hidden="true">•</span>
          <span>Direct Factory Supply</span>
          <span aria-hidden="true">•</span>
          <span>Professional Installation</span>
          <span aria-hidden="true">•</span>
          <a
            href="https://wa.me/917395913747"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap underline-offset-4 transition hover:text-amber-300 hover:underline"
          >
            Contact: +91 73959 13747
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#D8CBB8]/60 bg-[#F5F2EB]/95 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/evolve-window-mark.svg" alt="" width={44} height={44} aria-hidden="true" />
            <span className="max-w-40 leading-tight">
              <strong className="block text-sm tracking-[0.16em]">EVOLVE</strong>
              <span className="block text-[10px] tracking-[0.12em] text-stone-500">
                uPVC WINDOWS + DOORS
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                aria-current={label === "About" ? "page" : undefined}
                className={`font-serif text-base font-medium tracking-wide transition duration-300 hover:text-[#9B8063] ${
                  label === "About" ? "text-[#9B8063]" : "text-stone-600"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <Link
            href="/#contact"
            className="hidden items-center gap-2 rounded-sm border border-[#D8B995] bg-[#9B8063] px-5 py-3 font-serif text-sm font-semibold tracking-wide text-white shadow-sm shadow-[#292A27]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#292A27] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B8063] lg:inline-flex"
          >
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </Link>

          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-sm border border-[#D8CBB8] px-4 py-2 font-serif text-sm text-[#292A27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B8063]">
              Menu
            </summary>
            <div className="absolute right-0 top-full mt-2 w-52 border border-[#D8CBB8] bg-[#FFFDF8] p-2 shadow-lg">
              {navigation.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  aria-current={label === "About" ? "page" : undefined}
                  className="block px-3 py-2 font-serif text-base text-stone-700 transition hover:bg-[#F1E8D7] hover:text-[#9B8063]"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/#contact"
                className="mt-1 block border-t border-[#D8CBB8] px-3 py-3 font-serif text-sm font-semibold text-[#7C6644]"
              >
                Book a Consultation
              </Link>
            </div>
          </details>
        </nav>
      </header>

      <section className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-[#292A27] px-5 py-20 text-white sm:min-h-[500px] lg:px-8">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=85"
          alt="Contemporary luxury villa with a glass facade and pool"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171815]/90 via-[#171815]/65 to-[#171815]/25"
        />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#E0C27A]">
              About Evolve
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-[-.025em] sm:text-5xl lg:text-6xl">
              Trusted by Builders, Architects &amp; Homeowners
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-stone-100 sm:text-lg sm:leading-8">
              Evolve combines decades of manufacturing expertise with innovative
              design to create uPVC profiles that offer lasting strength,
              efficiency, and visual appeal.
            </p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden px-5 py-16 sm:py-20 lg:px-8">
        <Image
          src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2200&q=85"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[90%_center] lg:object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#171815]/55" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#E0C27A]">
              Built around your needs
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-[-.025em] text-white sm:text-5xl">
              Why Choose Evolve?
            </h2>
            <p className="mt-5 text-base leading-7 text-stone-100 sm:text-lg sm:leading-8">
              We combine quality uPVC materials, thoughtful engineering and
              reliable workmanship to deliver window and door solutions for
              modern homes and commercial spaces.
            </p>
          </div>

          <WhyChooseFeatures features={reasons} />
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#292A27] px-5 py-14 text-[#F5F2EB] lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/evolve-window-mark.svg" alt="" width={36} height={36} aria-hidden="true" />
              <p className="text-lg font-semibold tracking-[0.18em]">EVOLVE</p>
            </div>
            <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#D8CBB8]">
              uPVC Windows + Doors
            </p>
            <p className="mt-6 max-w-md text-sm leading-7 text-stone-300">
              Precision fenestration for refined spaces, everyday comfort and
              lasting performance.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold text-white">
              Contact
            </h2>
            <address className="mt-4 space-y-3 text-sm not-italic leading-6 text-stone-300">
              <p>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#D8CBB8]">
                  Address
                </span>
                Pozhichalur Main Road, Pasumpon Nagar, Pammal, Chennai, Tamil
                Nadu, 600075
              </p>
              <p>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#D8CBB8]">
                  Email
                </span>
                <a
                  href="mailto:info@evolvewindows.in"
                  className="transition hover:text-[#E0C27A]"
                >
                  info@evolvewindows.in
                </a>
              </p>
              <p>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#D8CBB8]">
                  Phone
                </span>
                <a
                  href="tel:+917395913747"
                  className="transition hover:text-[#E0C27A]"
                >
                  +91 73959 13747
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold text-white">
              Our Collection
            </h2>
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#D8CBB8]">
              By room
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-300">
              {footerRoomLinks.map((label) => (
                <li key={label}>
                  <Link
                    href="/#villa-series"
                    className="transition hover:text-[#E0C27A]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold text-white">
              All products
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-stone-300">
              {footerProductLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#E0C27A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
