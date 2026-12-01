import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const projects = [
  { image: "/projects/installed-project-01.jpeg", title: "Openable uPVC window installation" },
  { image: "/projects/installed-project-02.jpeg", title: "Custom uPVC window and doorway installation" },
  { image: "/projects/installed-project-03.jpeg", title: "Modern uPVC window and door installation" },
  { image: "/projects/installed-project-04.jpeg", title: "Multi-storey residential uPVC glazing" },
  { image: "/projects/installed-project-05.jpeg", title: "uPVC sliding door installation" },
  { image: "/projects/installed-project-06.jpeg", title: "uPVC balcony door installation" },
  { image: "/projects/installed-project-07.jpeg", title: "Large uPVC sliding door installation" },
  { image: "/projects/installed-project-08.jpeg", title: "Openable uPVC door installation" },
  { image: "/projects/installed-project-09.jpeg", title: "Residential uPVC windows and doors" },
  { image: "/projects/installed-project-10.jpeg", title: "Openable uPVC door in a residential setting" },
  { image: "/projects/installed-project-11.jpeg", title: "uPVC sliding windows on a balcony" },
  { image: "/projects/installed-project-12.jpeg", title: "Framed uPVC window installation" },
  { image: "/projects/installed-project-13.jpeg", title: "uPVC window with mesh panels" },
  { image: "/projects/installed-project-14.jpeg", title: "Modern building with uPVC glazing" },
  { image: "/projects/installed-project-15.jpeg", title: "uPVC window with exterior view" },
  { image: "/projects/installed-project-16.jpeg", title: "Kitchen uPVC window installation" },
];

const projectNavigation = [
  ["About", "/about"],
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Products", "/#products"],
  ["Contact Us", "/#contact"],
];

export default function ProjectsPage() {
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
          <a href="https://wa.me/917395913747" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline-offset-4 transition hover:text-amber-300 hover:underline">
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
              <span className="block text-[10px] tracking-[0.12em] text-stone-500">uPVC WINDOWS + DOORS</span>
            </span>
          </Link>
          <div className="hidden items-center gap-7 lg:flex">
            {projectNavigation.map(([label, href]) => (
              <Link key={label} href={href} aria-current={label === "Projects" ? "page" : undefined} className={`font-serif text-base font-medium tracking-wide transition duration-300 hover:text-[#9B8063] ${label === "Projects" ? "text-[#9B8063]" : "text-stone-600"}`}>
                {label}
              </Link>
            ))}
          </div>
          <Link href="/#contact" className="hidden items-center gap-2 rounded-sm border border-[#D8B995] bg-[#9B8063] px-5 py-3 font-serif text-sm font-semibold tracking-wide text-white shadow-sm shadow-[#292A27]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#292A27] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B8063] lg:inline-flex">
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-sm border border-[#D8CBB8] px-4 py-2 font-serif text-sm text-[#292A27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B8063]">
              Menu
            </summary>
            <div className="absolute right-0 top-full mt-2 w-52 border border-[#D8CBB8] bg-[#FFFDF8] p-2 shadow-lg">
              {projectNavigation.map(([label, href]) => (
                <Link key={label} href={href} aria-current={label === "Projects" ? "page" : undefined} className="block px-3 py-2 font-serif text-base text-stone-700 transition hover:bg-[#F1E8D7] hover:text-[#9B8063]">
                  {label}
                </Link>
              ))}
              <Link href="/#contact" className="mt-1 block border-t border-[#D8CBB8] px-3 py-3 font-serif text-sm font-semibold text-[#7C6644]">
                Book a Consultation
              </Link>
            </div>
          </details>
        </nav>
      </header>

      <section className="px-5 py-8 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <div
            className="relative isolate mb-6 min-h-[190px] overflow-hidden rounded-[28px] border border-[#6F5537] bg-[#292A27] shadow-[0_18px_50px_rgba(73,53,32,0.16)] sm:mb-8 lg:min-h-[210px]"
          >
            <div aria-hidden="true" className="collection-hero-image collection-hero-image-first" style={{ backgroundImage: "url('/product-pdf/image-5-1.png')" }} />
            <div aria-hidden="true" className="collection-hero-image collection-hero-image-second" style={{ backgroundImage: "url('/product-pdf/image-11-1.png')" }} />
            <div aria-hidden="true" className="collection-hero-image collection-hero-image-third" style={{ backgroundImage: "url('/product-pdf/image-7-1.png')" }} />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[1]"
              style={{ background: "linear-gradient(90deg, rgba(20,18,14,.82) 0%, rgba(20,18,14,.64) 58%, rgba(20,18,14,.28) 100%)" }}
            />
            <div className="relative z-10 flex min-h-[190px] flex-col justify-center p-7 sm:p-9 lg:min-h-[210px]">
              <div>
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.25em] text-[#F0DBA6]">
                  <span className="h-px w-8 bg-[#F0DBA6]" />
                  Projects
                </p>
                <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.05] tracking-[-.025em] text-white sm:text-5xl">
                  Spaces designed around you
                </h1>
              </div>
              <p className="mt-5 max-w-3xl text-sm leading-6 text-[#F8F1E7]">
                A curated collection of residential uPVC windows and doors, thoughtfully installed to complement modern homes and apartments.
              </p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article key={project.image} className="group overflow-hidden border border-[#D8CBB8] bg-[#FFFDF8] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={project.image} alt={project.title} fill priority={index === 0} className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </div>
                <div className="p-5">
                  <h2 className="font-serif text-xl font-medium text-[#292A27]">{project.title}</h2>
                  <p className="mt-2 text-sm text-stone-600">uPVC window and door installation reference</p>
                  <Link href="/#products" className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#7C6644] transition hover:text-[#A7792D]">
                    Explore our products <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#292A27] px-5 py-8 text-[#F5F2EB] lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/evolve-window-mark.svg" alt="" width={36} height={36} aria-hidden="true" />
              <p className="text-sm font-semibold tracking-[0.16em]">EVOLVE</p>
            </div>
            <p className="mt-1 text-xs text-stone-300">uPVC Windows + Doors</p>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#E0C27A] transition hover:text-white">
            Back to home <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </footer>
    </main>
  );
}
