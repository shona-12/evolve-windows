"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  ClipboardList,
  DraftingCompass,
  Factory,
  Headset,
  Menu,
  MessageCircle,
  Phone,
  Ruler,
  Sparkles,
  Store,
  Truck,
  Volume2,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import EnquiryForm from "@/components/enquiry-form";

const navLinks = [
  ["About", "/about"],
  ["Home", "#home"],
  ["Projects", "/projects"],
  ["Products", "#products"],
  ["Contact Us", "#contact"],
];

const products = [
  {
    category: "Window",
    title: "Casement Window",
    detail: "Side-hinged and outward-opening, it brings in fresh air and clear outdoor views.",
    features: [
      "Outward opening",
      "Easy handle operation",
      "Better ventilation",
    ],
    images: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Casement-Window-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"],
  },
  {
    category: "Window",
    title: "Sliding Window",
    detail: "Two panels slide sideways. It saves space and works well for kitchens and rooms.",
    features: ["Sideways-sliding panels", "Space-saving operation", "Easy to open and close"],
    images: ["https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Sliding-Window-1024x1024.webp", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"],
  },
  {
    category: "Window",
    title: "Sliding Mesh Window",
    detail: "A smooth sliding window with an insect mesh. It gives fresh air while keeping bugs outside.",
    features: ["Integrated insect mesh", "Fresh-air circulation", "Smooth sliding movement"],
    images: ["https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Sliding-Window-with-mesh-1024x1024.webp", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"],
  },
  {
    category: "Window",
    title: "Tilt and Turn Window",
    detail: "Tilts for safe air flow or opens fully. Easy to clean from inside.",
    features: ["Tilt or full-opening options", "Controlled ventilation", "Convenient indoor cleaning"],
    images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Combination-Window-1024x1024.webp", "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=85"],
  },
  { category: "Window", title: "Fixed Picture Window", detail: "A large window that does not open. It brings in more light and shows a wide outside view.", features: ["Fixed, non-opening design", "Wide outdoor views", "Lets in natural light"], images: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Fixed-Window-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
  { category: "Window", title: "Bay Window", detail: "A window that projects outside the wall. It adds more light and a lovely seating space.", features: ["Projects beyond the wall", "Brings in more daylight", "Creates a window-side nook"], images: ["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Combination-Window-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
  { category: "Window", title: "Awning Window", detail: "Opens from the bottom and top tilts outward. It gives air flow even during light rain.", features: ["Outward-opening sash", "Ventilates in light rain", "Useful for compact spaces"], images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Awning-Window-1024x1024.webp", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"] },
  { category: "Window", title: "Top Hung Window", detail: "Opens from the bottom edge at the top. Good for bathrooms and small rooms.", features: ["Top-hinged opening", "Compact ventilation option", "Suitable for smaller rooms"], images: ["https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Awning-Window-1024x1024.webp", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"] },
  { category: "Window", title: "French Window", detail: "A pair of tall doors that open to a balcony or garden. It brings in full daylight.", features: ["Paired opening panels", "Wide access to balconies", "Brings in natural light"], images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Casement-Window-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
  { category: "Window", title: "Villa 3-in-1 Window", detail: "Includes toughened glass, a steel grill and SS 304 insect mesh in one window.", features: ["Toughened glass", "Built-in steel security grill", "SS 304 insect mesh"], images: ["https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Sliding-Window-with-mesh-1024x1024.webp", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"] },
  { category: "Window", title: "uPVC Ventilator", detail: "A small, fixed window for toilets and utility areas. It lets air move while keeping privacy.", features: ["Compact ventilation design", "Allows air circulation", "Helps maintain privacy"], images: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/03/UPVC-Ventilators.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "Sliding Door", detail: "Moves sideways on smooth tracks. It is ideal for balconies and living rooms.", features: ["Sideways-sliding panels", "Space-saving opening", "Convenient balcony access"], images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Sliding-Door-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "Sliding Mesh Door", detail: "A wide sliding door with a built-in insect screen. It allows fresh air without insects.", features: ["Integrated insect screen", "Fresh-air circulation", "Smooth sliding movement"], images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Sliding-Door-with-Mesh-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "Slide and Fold Door", detail: "Several panels fold neatly to one side. It opens a room fully to a garden or patio.", features: ["Multi-panel folding design", "Folds neatly to one side", "Opens wide to patios"], images: ["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Sliding-Door-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "Lift and Slide Door", detail: "Lifts slightly as it opens for easy movement. Suitable for wide openings and heavy panels.", features: ["Lift-and-slide operation", "Designed for wide openings", "Smooth panel movement"], images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Sliding-Door-1024x1024.webp", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "Casement Door", detail: "A side-hinged door that swings open. Strong, simple and useful for rooms or terraces.", features: ["Side-hinged swing opening", "Simple handle operation", "Useful for rooms or terraces"], images: ["https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Casement-Door-1024x1024.webp", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "French Door", detail: "Two glass doors that open from the middle. It creates a bright classic entrance.", features: ["Paired glass door panels", "Opens from the center", "Classic style for bright entries"], images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Casement-Door-1024x1024.webp", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "Main Entrance Door", detail: "A strong and secure door for the main entry. Available in many colours and glass options.", features: ["Designed for main entrances", "Choice of colours and glass", "Made for everyday access"], images: ["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Casement-Door-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "Balcony Door", detail: "Made for frequent daily use. It gives rain protection, sound control and easy outdoor access.", features: ["Easy outdoor access", "Designed for daily use", "Rain and sound protection"], images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Sliding-Door-with-Mesh-1024x1024.webp", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"] },
  { category: "Door", title: "Pivot Door", detail: "A large modern door that turns on top and bottom hinges. It gives a strong design statement.", features: ["Top-and-bottom pivot hinges", "Contemporary statement design", "Smooth turning movement"], images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85", "https://vigneshindustries.in/wp-content/uploads/2026/01/UPVC-Casement-Door-1024x1024.webp", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"] },
];

const browseBySpace = [
  { label: "Bedroom", image: "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1200&q=85", description: "Create a calm, comfortable retreat with uPVC windows and doors designed to bring in natural light while helping reduce outside noise." },
  { label: "Kitchen", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", description: "Choose practical windows that bring in fresh air and daylight while staying easy to maintain." },
  { label: "Bathroom", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85", description: "Compact uPVC windows provide privacy and ventilation while standing up to moisture." },
  { label: "Study Room", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85", description: "Bright, well-insulated windows help create a comfortable space for focused work or study." },
  { label: "Balcony", image: "https://images.pexels.com/photos/34574609/pexels-photo-34574609/free-photo-of-bright-modern-room-with-sliding-glass-door.jpeg?auto=compress&w=1200&q=85", description: "Sliding uPVC doors create an easy connection to your balcony while maximizing natural light and saving interior space." },
  { label: "Living Room", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", description: "Frame your views and welcome more daylight with well-proportioned uPVC windows and doors." },
  { label: "Commercial Building", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85", description: "Durable uPVC window and door systems bring modern performance to offices and commercial spaces." },
];

const processSteps: { number: string; title: string; description: string; icon: LucideIcon }[] = [
  { number: "01", title: "Consultation", description: "Understand your needs, preferences, and the character of your space.", icon: ClipboardList },
  { number: "02", title: "Showroom Visit", description: "Experience our product range in person and get expert guidance.", icon: Store },
  { number: "03", title: "Customised Designs", description: "Get tailored design options suited to your style, space, and lifestyle.", icon: DraftingCompass },
  { number: "04", title: "Survey & Final Measurement", description: "We visit your site to ensure perfect fit and finish—down to the last millimetre.", icon: Ruler },
  { number: "05", title: "Precision Manufacturing", description: "Your windows and doors are crafted in ISO-certified facilities to global standards.", icon: Factory },
  { number: "06", title: "Delivery & Installation", description: "Handled by trained professionals, with care and efficiency.", icon: Truck },
  { number: "07", title: "Cleaning & Handover", description: "We leave your space spotless—ready to enjoy, with everything in place.", icon: ClipboardCheck },
  { number: "08", title: "After Sales Support", description: "Lifetime service, dedicated support, and peace of mind that lasts.", icon: Headset },
];

const processStepPositions = [
  { top: "8%", left: "50%" },
  { top: "20%", left: "80%" },
  { top: "50%", left: "92%" },
  { top: "80%", left: "80%" },
  { top: "92%", left: "50%" },
  { top: "80%", left: "20%" },
  { top: "50%", left: "8%" },
  { top: "20%", left: "20%" },
];

const footerRoomLinks = ["Living Room", "Bedroom", "Kitchen", "Bathroom", "Study Room", "Balcony"];

const footerProductLinks = [
  { label: "Windows", href: "#windows" },
  { label: "Doors", href: "#doors" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [browseTitleInView, setBrowseTitleInView] = useState(false);
  const [processTitleInView, setProcessTitleInView] = useState(false);
  const [activeProcessStepIndex, setActiveProcessStepIndex] = useState(0);
  const [selectedBrowseSpace, setSelectedBrowseSpace] = useState<(typeof browseBySpace)[number] | null>(null);
  const browseTitleRef = useRef<HTMLHeadingElement>(null);
  const browseSpaceViewportRef = useRef<HTMLDivElement>(null);
  const processTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = browseTitleRef.current;
    if (!title) return;

    const observer = new IntersectionObserver(
      ([entry]) => setBrowseTitleInView(entry.isIntersecting),
      { threshold: 0.5 },
    );

    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const title = processTitleRef.current;
    if (!title) return;

    const observer = new IntersectionObserver(
      ([entry]) => setProcessTitleInView(entry.isIntersecting),
      { threshold: 0.5 },
    );

    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedBrowseSpace) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedBrowseSpace(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedBrowseSpace]);

  const whatsappHref =
    "https://wa.me/917395913747?text=Hello%20Evolve%20Windows%2C%20please%20help%20with%20my%20window%20and%20door%20requirement.";
  const activeProcessStep = processSteps[activeProcessStepIndex];
  const ActiveProcessIcon = activeProcessStep.icon;
  const scrollBrowseSpaces = () => {
    const viewport = browseSpaceViewportRef.current;
    if (!viewport) return;

    const cards = Array.from(viewport.querySelectorAll<HTMLElement>(".browse-arc-card"));
    if (cards.length === 0) return;

    const viewportRight = viewport.getBoundingClientRect().right;
    const nextCard = cards.find((card) => card.getBoundingClientRect().right > viewportRight + 1) ?? cards[0];
    nextCard.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <main className="overflow-hidden bg-[#FAFAF9] pb-16 text-stone-900 md:pb-0">
      <div className="bg-stone-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-2 text-center text-[10px] font-semibold leading-5 tracking-wide sm:text-xs">
          <span>UPVC Windows &amp; Doors</span>
          <span aria-hidden="true">•</span>
          <span>Direct Factory Supply</span>
          <span aria-hidden="true">•</span>
          <span>Professional Installation</span>
          <span aria-hidden="true">•</span>
          <a href="https://wa.me/917395913747" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline-offset-4 transition hover:text-amber-300 hover:underline">Contact: +91 73959 13747</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#D8CBB8]/60 bg-[#F5F2EB]/95 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <Image src="/evolve-window-mark.svg" alt="" width={44} height={44} aria-hidden="true" />
            <span className="max-w-40 leading-tight">
              <strong className="block text-sm tracking-[0.16em]">EVOLVE</strong>
              <span className="block text-[10px] tracking-[0.12em] text-stone-500">uPVC WINDOWS + DOORS</span>
            </span>
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} className="font-serif text-base font-medium tracking-wide text-stone-600 transition duration-300 hover:text-[#9B8063]">{label}</a>
            ))}
          </div>
          <a href="#contact" className="hidden items-center gap-2 rounded-sm border border-[#D8B995] bg-[#9B8063] px-5 py-3 font-serif text-sm font-semibold tracking-wide text-white shadow-sm shadow-[#292A27]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#292A27] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B8063] lg:inline-flex">
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </a>
          <button className="p-2 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-stone-200 bg-white px-5 py-5 lg:hidden">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-stone-100 py-3 font-serif text-lg tracking-wide">{label}</a>
            ))}
          </div>
        )}
      </header>

      <section id="home" className="relative isolate overflow-hidden bg-[#292A27]">
        <Image
          src="/hero-luxury-interior.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(20,18,14,.82) 0%, rgba(20,18,14,.64) 54%, rgba(20,18,14,.38) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto grid min-h-[680px] max-w-[1320px] lg:grid-cols-[54%_46%]">
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-10 lg:py-20 xl:px-16">
            <h1 className="luxury-reveal-delay max-w-[650px] text-[3.15rem] font-medium leading-[1.02] tracking-[-.035em] text-white sm:text-[4.25rem] lg:text-[5.25rem]">
              Windows &amp; Doors That Make Every Space Better.
            </h1>
            <p className="luxury-reveal-delay mt-7 font-serif text-xl italic text-[#F0E4D6] sm:text-2xl">Quality you can see. Comfort you can feel.</p>
            <p className="luxury-reveal-delay mt-5 max-w-xl text-base leading-7 text-white/85">
              Explore thoughtfully designed uPVC windows and doors for independent homes, villas, apartments and commercial projects.
            </p>
            <div className="luxury-reveal-delay mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#products" className="flex h-14 items-center justify-center gap-3 bg-[#292A27] px-7 text-sm font-semibold text-white transition duration-300 hover:bg-[#9B8063]">
                Explore Our Collections <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="group flex h-14 items-center justify-center gap-3 rounded-sm border border-[#D8B995]/70 bg-[#292A27]/35 px-7 font-serif text-base font-semibold tracking-wide text-white shadow-lg shadow-black/10 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#D8B995] hover:bg-[#9B8063] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Discuss Your Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="luxury-reveal-delay mt-10 grid divide-y divide-white/20 border-y border-white/30 text-xs font-semibold text-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <span className="flex min-h-16 items-center py-4 sm:pr-5">10+ Years of Industry Experience</span>
              <span className="flex min-h-16 items-center py-4 sm:px-5">Durable uPVC Systems</span>
              <span className="flex min-h-16 items-center py-4 sm:pl-5">Quality Craftsmanship</span>
            </div>
          </div>
          <div className="relative min-h-[520px] bg-transparent lg:min-h-full">
            <div className="absolute inset-y-0 right-0 flex w-full items-center justify-end p-5 sm:p-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="bg-[#EEEAE2]">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
          <div className="relative isolate min-h-[360px] overflow-hidden bg-[#292A27]">
            <div aria-hidden="true" className="collection-hero-image collection-hero-image-first" style={{ backgroundImage: "url('/product-pdf/image-5-1.png')" }} />
            <div aria-hidden="true" className="collection-hero-image collection-hero-image-second" style={{ backgroundImage: "url('/product-pdf/image-11-1.png')" }} />
            <div aria-hidden="true" className="collection-hero-image collection-hero-image-third" style={{ backgroundImage: "url('/product-pdf/image-7-1.png')" }} />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[1]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(20,18,14,.82) 0%, rgba(20,18,14,.64) 58%, rgba(20,18,14,.28) 100%)",
              }}
            />
            <div className="relative z-10 flex min-h-[360px] max-w-3xl flex-col justify-center px-6 py-8 sm:px-10 lg:px-16">
              <h2 className="font-serif text-4xl font-medium italic leading-tight tracking-[-.025em] text-white sm:text-5xl">
                Explore Our Window &amp; Door Systems
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/85">
                Discover a versatile range of uPVC windows and doors, combining practical functionality, contemporary designs and solutions for different types of space.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#windows" className="group inline-flex h-12 items-center gap-3 rounded-sm bg-[#9B8063] px-5 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#292A27] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Windows <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#doors" className="group inline-flex h-12 items-center gap-3 rounded-sm border border-white/60 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Doors <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
          <ProductCollection id="windows" title="Windows" eyebrow="uPVC window collection" items={products.filter((product) => product.category === "Window")} compact highlightHeading animatedTitle />
          <ProductCollection id="doors" title="Doors" eyebrow="uPVC door collection" items={products.filter((product) => product.category === "Door")} highlightHeading animatedTitle />
        </div>
      </section>

      <section id="our-process" className="process-luxury-section relative isolate overflow-hidden px-5 pb-6 pt-10 lg:px-8 lg:pb-8 lg:pt-14">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#171815]/55" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="process-luxury-panel mx-auto max-w-4xl rounded-sm border border-[#C6A15B]/70 px-6 py-5 text-center sm:px-10 sm:py-6">
            <p className="relative z-10 text-xs font-bold uppercase tracking-[.24em] text-[#A7792D]">The Evolve experience</p>
            <h2 ref={processTitleRef} className={`browse-luxury-title relative z-10 mt-2 font-serif text-4xl font-medium leading-tight tracking-[-.02em] text-[#292A27] sm:text-5xl${processTitleInView ? " browse-title-in-view" : ""}`}>
              <span className="browse-book-page browse-book-page-left block">From first visit to final fit,</span>
              <span className="browse-book-page browse-book-page-right browse-gold-title block italic">we handle it all</span>
            </h2>
          </div>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
            <div className="process-orbit-panel mx-auto w-full max-w-[430px] border border-[#D8CBB8]/70 bg-[#FBF8F1] p-4 shadow-[0_12px_35px_rgba(0,0,0,.18)] sm:p-6">
              <div className="process-orbit relative mx-auto aspect-square">
                <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-[#C6A15B]/45" />
                <div aria-hidden="true" className="absolute inset-[20%] rounded-full border border-[#C6A15B]/25" />
                <div aria-hidden="true" className="process-orbit-core absolute inset-[32%] rounded-full border border-[#C6A15B]/45 shadow-[0_12px_35px_rgba(0,0,0,.24)]">
                  <div className="absolute inset-[12%] grid place-items-center rounded-full border border-[#C6A15B]/45">
                    <div className="text-center">
                      <span className="font-serif text-5xl text-[#A7792D]">E</span>
                      <span className="mt-1 block text-[9px] font-bold uppercase tracking-[.2em] text-[#7C6644]">Evolve</span>
                    </div>
                  </div>
                </div>

                {processSteps.map((step, index) => {
                  const StepIcon = step.icon;
                  const isActive = index === activeProcessStepIndex;

                  return (
                    <button
                      key={step.number}
                      type="button"
                      aria-label={`${step.number} ${step.title}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveProcessStepIndex(index)}
                      className={`absolute z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border shadow-md transition duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7792D] sm:h-14 sm:w-14 ${isActive ? "border-[#D8B66A] bg-[#A7792D] text-white shadow-[0_8px_24px_rgba(167,121,45,.35)]" : "border-[#D8CBB8] bg-white text-[#A7792D] hover:border-[#A7792D]"}`}
                      style={processStepPositions[index]}
                    >
                      <StepIcon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div id="process-step-detail" aria-live="polite" className="min-h-64 border border-[#D8CBB8]/70 bg-[#FBF8F1] p-6 text-[#292A27] shadow-[0_12px_35px_rgba(0,0,0,.18)] sm:p-9">
              <div key={activeProcessStep.number} className="process-step-content">
                <p className="text-xs font-bold uppercase tracking-[.22em] text-[#A7792D]">
                  Step {activeProcessStep.number} <span className="px-2 text-[#B9AA8F]">/</span> 08
                </p>
                <div className="mt-5 flex items-start gap-5 sm:gap-7">
                  <span className="shrink-0 font-serif text-6xl font-medium leading-none text-[#C6A15B] sm:text-8xl">{activeProcessStep.number}</span>
                  <div className="pt-1">
                    <div className="mb-4 grid h-10 w-10 place-items-center rounded-full border border-[#C6A15B]/45 bg-[#F1E8D7] text-[#A7792D]">
                      <ActiveProcessIcon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#292A27] sm:text-3xl">{activeProcessStep.title}</h3>
                    <p className="mt-3 max-w-lg text-base leading-7 text-stone-600">{activeProcessStep.description}</p>
                  </div>
                </div>
                <div className="mt-8 h-1 overflow-hidden rounded-full bg-[#E8DDC7]">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#A7792D] to-[#E0C27A] transition-all duration-500" style={{ width: `${((activeProcessStepIndex + 1) / processSteps.length) * 100}%` }} />
                </div>
                <div className="mt-5 flex justify-between gap-3">
                  <button type="button" onClick={() => setActiveProcessStepIndex((activeProcessStepIndex + processSteps.length - 1) % processSteps.length)} className="text-sm font-semibold text-[#7C6644] transition hover:text-[#A7792D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7792D]">
                    Previous
                  </button>
                  <button type="button" onClick={() => setActiveProcessStepIndex((activeProcessStepIndex + 1) % processSteps.length)} className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C6644] transition hover:text-[#A7792D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7792D]">
                    Next <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="villa-series" className="bg-[#F8F4F0]">
        <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
          <div className="browse-luxury-panel mx-auto max-w-3xl rounded-sm border border-[#C6A15B]/70 px-6 py-6 text-center sm:px-10 sm:py-8">
            <h2 ref={browseTitleRef} className={`browse-luxury-title relative z-10 font-serif text-4xl font-medium leading-[1.05] tracking-[-.02em] text-[#292A27] sm:text-6xl${browseTitleInView ? " browse-title-in-view" : ""}`}>
              <span className="browse-book-page browse-book-page-left browse-gold-title block italic">Browse</span>
              <span className="browse-book-page browse-book-page-right block">to find your perfect fit</span>
            </h2>
            <p className="browse-space-label relative z-10 mt-2 text-xs font-bold uppercase tracking-[.28em]">By Space</p>
          </div>

          <div ref={browseSpaceViewportRef} className="browse-arc-viewport mt-6 -mx-5 overflow-x-auto px-5 pb-10 pt-2 lg:-mx-8 lg:px-8" role="region" aria-label="Browse spaces" tabIndex={0}>
            <div className="browse-arc-track flex w-max items-center gap-4">
              {browseBySpace.map((item) => (
                <article key={item.label} className="browse-arc-card group relative h-72 w-[76vw] max-w-[290px] shrink-0 snap-center overflow-hidden rounded-sm border border-stone-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg sm:w-[42vw] md:w-[28vw] xl:w-[230px]">
                  <div className="relative h-full overflow-hidden">
                    <Image src={item.image} alt={item.label === "Balcony" ? "Balcony with sliding glass doors" : item.label === "Bathroom" ? "Bathroom interior" : item.label} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 640px) 76vw, (max-width: 1280px) 28vw, 230px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-white">
                    <span className="text-lg font-semibold">{item.label}</span>
                    <button type="button" onClick={() => setSelectedBrowseSpace(item)} aria-label={`View ${item.label} details`} className="grid h-9 w-9 place-items-center rounded-full border border-white/70 bg-white/10 transition duration-300 hover:border-[#E0C27A] hover:bg-[#A7792D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-1 flex justify-center">
            <button type="button" onClick={scrollBrowseSpaces} aria-label="Show next spaces" className="group inline-flex items-center gap-3 rounded-full border border-[#C6A15B]/70 bg-[#FFFDF8] py-2 pl-5 pr-2 text-sm font-semibold text-[#7C6644] shadow-sm transition hover:border-[#A7792D] hover:text-[#A7792D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A7792D]">
              <span>More spaces</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#A7792D] text-white transition group-hover:bg-[#7C6644]">
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {selectedBrowseSpace && (
        <div className="fixed inset-0 z-[100] grid place-items-center p-5">
          <button type="button" aria-label="Close space details" onClick={() => setSelectedBrowseSpace(null)} className="absolute inset-0 bg-black/65 backdrop-blur-sm" />
          <div role="dialog" aria-modal="true" aria-labelledby="browse-space-dialog-title" className="relative grid max-h-[90vh] w-full max-w-3xl overflow-auto rounded-sm border border-[#C6A15B]/60 bg-[#FBF8F1] shadow-[0_24px_70px_rgba(0,0,0,.4)] md:grid-cols-2">
            <div className="relative min-h-56 md:min-h-[380px]">
              <Image src={selectedBrowseSpace.image} alt={`${selectedBrowseSpace.label} interior`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent md:bg-gradient-to-r" />
            </div>
            <div className="relative flex flex-col justify-center p-7 sm:p-10">
              <button type="button" autoFocus aria-label="Close space details" onClick={() => setSelectedBrowseSpace(null)} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-[#D8CBB8] text-[#7C6644] transition hover:bg-[#F1E8D7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A7792D]">
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
              <p className="text-xs font-bold uppercase tracking-[.24em] text-[#A7792D]">By Space</p>
              <h2 id="browse-space-dialog-title" className="mt-3 font-serif text-3xl font-medium text-[#292A27] sm:text-4xl">{selectedBrowseSpace.label}</h2>
              <p className="mt-4 text-base leading-7 text-stone-600">{selectedBrowseSpace.description}</p>
              <a href="#products" onClick={() => setSelectedBrowseSpace(null)} className="mt-7 inline-flex items-center gap-3 self-start border-b border-[#C6A15B] pb-2 text-sm font-semibold text-[#7C6644] transition hover:text-[#A7792D]">
                Explore window &amp; door systems <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      <section className="trusted-by-section relative isolate overflow-hidden px-5 py-12 text-center lg:px-8 lg:py-16">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#171815]/65" />
        <div className="relative z-10 mx-auto max-w-5xl border-y border-[#E0C27A]/45 px-5 py-8 sm:px-10 sm:py-10">
          <p className="text-xs font-bold uppercase tracking-[.28em] text-[#E0C27A]">Trusted by</p>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-[-.025em] text-white sm:text-5xl lg:text-6xl">
            India’s leading
            <span className="trusted-by-title-accent mt-1 block italic">builders and architects</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-lg italic leading-8 text-stone-100 sm:text-xl">
            When the project demands precision and elegance, they choose Evolve
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#292A27] px-5 py-14 text-[#F5F2EB] lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/evolve-window-mark.svg" alt="" width={36} height={36} aria-hidden="true" />
              <p className="text-lg font-semibold tracking-[0.18em]">EVOLVE</p>
            </div>
            <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#D8CBB8]">uPVC Windows + Doors</p>
            <p className="mt-6 max-w-md text-sm leading-7 text-stone-300">Precision fenestration for refined spaces, everyday comfort and lasting performance.</p>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold text-white">Contact</h2>
            <address className="mt-4 space-y-3 text-sm not-italic leading-6 text-stone-300">
              <p><span className="block text-xs font-semibold uppercase tracking-wider text-[#D8CBB8]">Address</span>Pozhichalur Main Road, Pasumpon Nagar, Pammal, Chennai, Tamil Nadu, 600075</p>
              <p><span className="block text-xs font-semibold uppercase tracking-wider text-[#D8CBB8]">Email</span><a href="mailto:info@evolvewindows.in" className="transition hover:text-[#E0C27A]">info@evolvewindows.in</a></p>
              <p>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#D8CBB8]">Phone</span>
                <a href="tel:+917395913747" className="transition hover:text-[#E0C27A]">+91 73959 13747</a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold text-white">Our Collection</h2>
            <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#D8CBB8]">By room</h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-300">
              {footerRoomLinks.map((label) => {
                const space = browseBySpace.find((item) => item.label === label);
                return space ? (
                  <li key={label}>
                    <button type="button" onClick={() => setSelectedBrowseSpace(space)} className="text-left transition hover:text-[#E0C27A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0C27A]">
                      {label}
                    </button>
                  </li>
                ) : null;
              })}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold text-white">All products</h2>
            <ul className="mt-4 space-y-2 text-sm text-stone-300">
              {footerProductLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition hover:text-[#E0C27A]">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl justify-end border-t border-white/10 pt-5">
          <Link
            href="/admin"
            aria-label="Admin sign in"
            title="Admin sign in"
            className="grid h-8 w-8 place-items-center rounded-full border border-[#D8CBB8]/60 font-serif text-sm font-semibold text-[#D8CBB8] transition hover:border-[#E0C27A] hover:text-[#E0C27A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0C27A]"
          >
            E
          </Link>
        </div>
      </footer>

      <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 gap-px bg-white p-2 shadow-[0_-8px_30px_rgba(28,25,23,.12)] md:hidden">
        <a href={whatsappHref} target="_blank" className="flex h-12 items-center justify-center gap-2 rounded-sm bg-[#25D366] text-sm font-bold text-white"><MessageCircle className="h-5 w-5" />WhatsApp Chat</a>
        <a href="tel:+917395913747" className="flex h-12 items-center justify-center gap-2 rounded-sm bg-stone-900 text-sm font-bold text-white"><Phone className="h-5 w-5" />Call Factory</a>
      </div>
    </main>
  );
}
function ProductVisual({ category, title }: { category: string; title: string }) {
  const isDoor = category === "Door";
  const isFold = title.includes("Fold");
  const isSlider = title.includes("Sliding") || title.includes("Slide");
  const isSwingDoor = isDoor && !isFold && !isSlider;
  const panels = isFold ? 4 : isSlider ? 2 : isDoor ? 1 : 2;
  const mechanism = isFold
    ? "fold"
    : isSlider
      ? "slider"
      : title.includes("Casement")
        ? isDoor ? "swing" : "casement"
        : title.includes("French") || title.includes("Pivot")
          ? "swing"
          : title.includes("Tilt")
            ? "tilt"
            : title.includes("Awning")
              ? "awning"
              : title.includes("Top Hung")
                ? "top-hung"
                : isDoor
                  ? "swing"
                  : isSwingDoor ? "swing" : "fixed";

  return (
    <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(145deg,#f6f5f2,#fff_58%,#eceae5)]">
      <div className={`product-frame product-${mechanism} relative h-[76%] bg-white shadow-[0_14px_32px_rgba(28,25,23,.16)] ring-1 ring-stone-300 ${isDoor ? "w-[42%]" : "w-[72%]"}`}>
        <div className="absolute inset-[5px] grid gap-1 border border-stone-500 bg-[#dbe7ea]" style={{ gridTemplateColumns: `repeat(${panels}, minmax(0, 1fr))` }}>
          {Array.from({ length: panels }).map((_, panel) => (
            <div key={panel} className={`product-panel product-panel-${mechanism} product-panel-${panel + 1} relative border border-stone-400 bg-[linear-gradient(135deg,#fff_0%,#edf5f4_48%,#cad9dc_100%)]`}>
              <div className="absolute inset-x-0 top-[48%] h-px bg-stone-400/70" />
              {isDoor && <span className="absolute right-2 top-[53%] h-5 w-1 rounded-full bg-amber-800 shadow-sm" />}
              {isFold && panel < panels - 1 && <span className="absolute right-[-3px] top-[8%] h-[84%] w-[2px] bg-stone-500" />}
            </div>
          ))}
        </div>
        {title.includes("Tilt") && <span className="absolute left-[-4px] top-[8%] h-[84%] w-2 rotate-[-4deg] border border-stone-400 bg-white/90 shadow-sm" />}
        <span className="absolute bottom-[-9px] left-[-7px] right-[-7px] h-2 bg-stone-300" />
        <span className="absolute left-[-7px] top-[4%] h-[92%] w-1 bg-stone-300" />
        <span className="absolute right-[-7px] top-[4%] h-[92%] w-1 bg-stone-300" />
      </div>
      <span className="absolute bottom-[3%] text-[8px] font-bold uppercase tracking-[.18em] text-stone-400">{title}</span>
    </div>
  );
}

function ProductCollection({ id, title, eyebrow, items, compact = false, highlightHeading = false, animatedTitle = false }: { id: string; title: string; eyebrow: string; items: typeof products; compact?: boolean; highlightHeading?: boolean; animatedTitle?: boolean }) {
  return (
    <div id={id} className={compact ? "mt-6" : "mt-12"}>
      <div className={`${highlightHeading ? "collection-heading-backdrop mb-5 rounded-sm border border-[#D8B995]/30 px-6 py-5 sm:px-8" : "mb-7 border-b border-[#D8CBB8] pb-5"} ${animatedTitle ? "animated-collection-heading" : ""}`}>
        <p className={`text-[10px] font-bold uppercase tracking-[.22em] ${highlightHeading ? "text-[#D8B995]" : "text-[#9B8063]"}`}>{eyebrow}</p>
        <h3 className={`mt-2 text-3xl font-medium sm:text-4xl ${highlightHeading ? "text-white" : "text-[#292A27]"} ${animatedTitle ? "animated-collection-title" : ""}`}>{title}</h3>
        {animatedTitle && <span aria-hidden="true" className="animated-collection-underline mt-3 block h-0.5 w-16 bg-[#D8B995]" />}
      </div>
      <div className="space-y-5">
        {items.map((product) => (
          <article key={product.title} className="overflow-hidden rounded-sm border border-stone-200 bg-white">
            <div className="grid lg:grid-cols-[.8fr_2fr]">
              <div className="p-6 lg:p-8">
                <h3 className="mt-3 text-2xl font-semibold">{product.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-stone-600">{product.detail}</p>
                {"features" in product && Array.isArray(product.features) && (
                  <div className="mt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#9B8063]">Key Features</p>
                    <ul className="mt-3 space-y-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm leading-5 text-stone-600">
                          <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9B8063]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div className="grid gap-px bg-stone-200 md:grid-cols-2">
                <div className="relative min-h-[330px] overflow-hidden bg-stone-100">
                  <ProductVisual category={product.category} title={product.title} />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-stone-700">Product view</span>
                </div>
                <div className="relative min-h-[330px] overflow-hidden bg-stone-100">
                  <Image src={product.images[1]} alt={`${product.title} installed on a wall`} fill className="object-cover transition duration-700 hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 50vw" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-stone-700">Installed on wall</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
