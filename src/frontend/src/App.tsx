import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronDown,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  MapPin,
  Phone,
  Twitter,
  X,
  ZoomIn,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ── Types ────────────────────────────────────────────────────────────────────
type Category = "All" | "Realism" | "Tribal" | "Minimal" | "Custom";
interface PortfolioItem {
  id: number;
  src: string;
  category: Exclude<Category, "All">;
  title: string;
}

// ── Portfolio Data ────────────────────────────────────────────────────────────
const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    src: "/assets/generated/tattoo-realism-1.dim_600x700.jpg",
    category: "Realism",
    title: "Portrait Realism",
  },
  {
    id: 2,
    src: "/assets/generated/tattoo-realism-2.dim_600x700.jpg",
    category: "Realism",
    title: "Wildlife Realism",
  },
  {
    id: 3,
    src: "/assets/generated/tattoo-tribal-1.dim_600x700.jpg",
    category: "Tribal",
    title: "Polynesian Tribal",
  },
  {
    id: 4,
    src: "/assets/generated/tattoo-tribal-2.dim_600x700.jpg",
    category: "Tribal",
    title: "Maori Sleeve",
  },
  {
    id: 5,
    src: "/assets/generated/tattoo-minimal-1.dim_600x700.jpg",
    category: "Minimal",
    title: "Fine Line Minimal",
  },
  {
    id: 6,
    src: "/assets/generated/tattoo-minimal-2.dim_600x700.jpg",
    category: "Minimal",
    title: "Geometric Minimal",
  },
  {
    id: 7,
    src: "/assets/generated/tattoo-custom-1.dim_600x700.jpg",
    category: "Custom",
    title: "Dragon Custom",
  },
  {
    id: 8,
    src: "/assets/generated/tattoo-custom-2.dim_600x700.jpg",
    category: "Custom",
    title: "Neo-trad Custom",
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Realism",
  "Tribal",
  "Minimal",
  "Custom",
];

// ── Icons ─────────────────────────────────────────────────────────────────────
function NeedleIcon() {
  return (
    <svg
      role="img"
      aria-label="Tattoo needle icon"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Tattoo needle</title>
      <path
        d="M20 4L4 20"
        stroke="#FF2A2A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 4L16 8M4 20L8 16"
        stroke="#FF2A2A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="4" r="2" fill="#FF2A2A" />
      <path
        d="M4 20L2 22"
        stroke="#FF2A2A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      role="img"
      aria-label="WhatsApp"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      role="img"
      aria-label="Success checkmark"
      className="w-8 h-8"
      fill="none"
      viewBox="0 0 24 24"
    >
      <title>Success</title>
      <path
        d="M5 13l4 4L19 7"
        stroke="#FF2A2A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ── GlowCursor ────────────────────────────────────────────────────────────────
function GlowCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Skip on touch/coarse pointer devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const FACTOR = 0.12;

    const animate = () => {
      posRef.current.x = lerp(posRef.current.x, targetRef.current.x, FACTOR);
      posRef.current.y = lerp(posRef.current.y, targetRef.current.y, FACTOR);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${posRef.current.x - 20}px, ${posRef.current.y - 20}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 40,
        height: 40,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(255,42,42,0.18) 0%, transparent 70%)",
        filter: "blur(8px)",
        pointerEvents: "none",
        zIndex: 9999,
        willChange: "transform",
      }}
    />
  );
}

// ── TiltCard wrapper ──────────────────────────────────────────────────────────
interface TiltCardProps {
  maxAngle?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  onClick?: () => void;
  onMouseEnter?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseLeave?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  dataOcid?: string;
  as?: "div" | "button";
}

function TiltCard({
  maxAngle = 8,
  className,
  style,
  children,
  onClick,
  onMouseEnter,
  onMouseLeave,
  dataOcid,
  as = "div",
}: TiltCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rY = x * maxAngle * 2;
      const rX = -y * maxAngle * 2;
      el.style.transform = `perspective(800px) rotateX(${rX}deg) rotateY(${rY}deg) scale(1.02)`;
      el.style.boxShadow = `0 ${rX * 1.5}px ${12 + Math.abs(rX) * 2}px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,42,42,0.15)`;
    },
    [maxAngle],
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (ref.current) {
        ref.current.style.transform =
          "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
        ref.current.style.boxShadow = "";
      }
      onMouseLeave?.(e as React.MouseEvent<HTMLButtonElement>);
    },
    [onMouseLeave],
  );

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      onMouseEnter?.(e as React.MouseEvent<HTMLButtonElement>);
    },
    [onMouseEnter],
  );

  const tiltStyle: React.CSSProperties = {
    willChange: "transform",
    transition: "transform 180ms ease-in-out, box-shadow 180ms ease-in-out",
    ...style,
  };

  if (as === "button") {
    return (
      <button
        type="button"
        ref={ref as React.RefObject<HTMLButtonElement>}
        className={className}
        style={tiltStyle}
        onClick={onClick}
        onMouseMove={
          handleMouseMove as unknown as React.MouseEventHandler<HTMLButtonElement>
        }
        onMouseEnter={
          handleMouseEnter as unknown as React.MouseEventHandler<HTMLButtonElement>
        }
        onMouseLeave={
          handleMouseLeave as unknown as React.MouseEventHandler<HTMLButtonElement>
        }
        data-ocid={dataOcid}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      style={tiltStyle}
      onMouseMove={
        handleMouseMove as unknown as React.MouseEventHandler<HTMLDivElement>
      }
      onMouseLeave={
        handleMouseLeave as unknown as React.MouseEventHandler<HTMLDivElement>
      }
      data-ocid={dataOcid}
    >
      {children}
    </div>
  );
}

// ── ParallaxLayer ─────────────────────────────────────────────────────────────
interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

function ParallaxLayer({
  children,
  speed = 0.06,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const isMobileRef = useRef(false);

  useEffect(() => {
    isMobileRef.current = window.matchMedia("(max-width: 768px)").matches;
    const el = ref.current;
    if (!el) return;
    el.style.willChange = "transform";

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const el2 = ref.current;
        if (!el2) return;
        const rect = el2.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - window.innerHeight / 2;
        const effectiveSpeed = isMobileRef.current ? speed * 0.35 : speed;
        el2.style.transform = `translateY(${center * effectiveSpeed}px)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

// ── useScrollReveal ───────────────────────────────────────────────────────────
function useScrollReveal(options?: { threshold?: number }) {
  const threshold = options?.threshold ?? 0.15;

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [threshold]);
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Portfolio", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Booking", href: "#booking" },
    { label: "Contact", href: "#contact" },
  ];

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    window.location.href = href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink-900/95 backdrop-blur-md shadow-lg border-b border-ink-300/20"
          : "bg-transparent"
      }`}
      data-ocid="nav.panel"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group neon-hover"
          data-ocid="nav.link"
        >
          <NeedleIcon />
          <span className="font-display font-bold text-lg md:text-xl text-ink-50 tracking-wide group-hover:text-neon-red transition-colors">
            InkBuzz Tattoo
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-ink-100 hover:text-neon-red transition-colors text-sm font-medium uppercase tracking-widest neon-hover"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#booking"
          className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold uppercase tracking-widest text-white bg-neon-red neon-glow hover:bg-red-600 transition-all neon-hover"
          data-ocid="nav.primary_button"
        >
          Book Now
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-ink-100 hover:text-neon-red p-2 neon-hover"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-current mb-1.5 transition-all" />
          <span className="block w-6 h-0.5 bg-current mb-1.5 transition-all" />
          <span className="block w-4 h-0.5 bg-current transition-all" />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-ink-800/98 backdrop-blur-md border-t border-ink-300/20 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.label}
              className="text-ink-100 hover:text-neon-red transition-colors text-sm font-medium uppercase tracking-widest py-2 text-left neon-hover"
              onClick={() => handleMobileNav(link.href)}
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            className="inline-flex items-center justify-center px-5 py-3 rounded-full text-sm font-semibold uppercase tracking-widest text-white bg-neon-red neon-glow mt-2 neon-hover"
            onClick={() => handleMobileNav("#booking")}
            data-ocid="nav.primary_button"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId: number;
    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1600x900.jpg')",
          transform: `translateY(${scrollY * 0.4}px)`,
        }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-900" />

      {/* Floating decorative icons */}
      {/* Icon 1: Tattoo Needle — left side */}
      <div
        aria-hidden="true"
        className="hero-float-a hidden sm:block"
        style={{
          position: "absolute",
          left: "15%",
          top: "30%",
          opacity: 0.2,
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <svg
          role="presentation"
          width="52"
          height="52"
          viewBox="0 0 52 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="8"
            y1="44"
            x2="40"
            y2="12"
            stroke="#FF2A2A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="36"
            y1="8"
            x2="44"
            y2="16"
            stroke="#FF2A2A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="40"
            y1="12"
            x2="44"
            y2="8"
            stroke="#FF2A2A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="40" cy="12" r="3" fill="#FF2A2A" />
          <line
            x1="8"
            y1="44"
            x2="5"
            y2="47"
            stroke="#FF2A2A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Icon 2: Ink Drop — right side */}
      <div
        aria-hidden="true"
        className="hero-float-b hidden sm:block"
        style={{
          position: "absolute",
          left: "80%",
          top: "25%",
          opacity: 0.18,
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <svg
          role="presentation"
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M24 6 C24 6 10 20 10 30 C10 37.7 16.3 44 24 44 C31.7 44 38 37.7 38 30 C38 20 24 6 24 6Z"
            stroke="#FF2A2A"
            strokeWidth="2"
            fill="rgba(255,42,42,0.08)"
          />
          <path
            d="M18 34 C18 34 20 38 24 38"
            stroke="#FF2A2A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Icon 3: Compass/Design — lower left side */}
      <div
        aria-hidden="true"
        className="hero-float-c hidden sm:block"
        style={{
          position: "absolute",
          left: "12%",
          top: "65%",
          opacity: 0.18,
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <svg
          role="presentation"
          width="50"
          height="50"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="25" cy="25" r="10" stroke="#FF2A2A" strokeWidth="1.5" />
          <circle
            cx="25"
            cy="25"
            r="20"
            stroke="#FF2A2A"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <line
            x1="25"
            y1="5"
            x2="25"
            y2="45"
            stroke="#FF2A2A"
            strokeWidth="1"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <line
            x1="5"
            y1="25"
            x2="45"
            y2="25"
            stroke="#FF2A2A"
            strokeWidth="1"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <line
            x1="11"
            y1="11"
            x2="39"
            y2="39"
            stroke="#FF2A2A"
            strokeWidth="1"
            strokeLinecap="round"
            strokeOpacity="0.4"
          />
          <line
            x1="39"
            y1="11"
            x2="11"
            y2="39"
            stroke="#FF2A2A"
            strokeWidth="1"
            strokeLinecap="round"
            strokeOpacity="0.4"
          />
          <circle cx="25" cy="25" r="3" fill="#FF2A2A" fillOpacity="0.5" />
        </svg>
      </div>

      <div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        style={{
          transform: `translateY(${scrollY * 0.15}px)`,
          opacity: Math.max(0, 1 - scrollY / 600),
        }}
      >
        <p className="text-ink-100 text-sm uppercase tracking-[0.4em] mb-6 font-medium">
          Premium Tattoo Studio
        </p>
        <h1 className="font-display font-bold leading-none mb-3">
          <span className="block text-5xl sm:text-7xl md:text-8xl text-ink-50 tracking-tight">
            ARTISTRY.
          </span>
          <span className="block text-5xl sm:text-7xl md:text-8xl text-ink-50 tracking-tight">
            PASSION.
          </span>
        </h1>
        <div className="my-4">
          <span
            className="font-display font-bold text-4xl sm:text-6xl md:text-7xl neon-glow-text"
            style={{ color: "#FF2A2A" }}
          >
            INKBUZZ TATTOO.
          </span>
        </div>
        <p className="text-ink-100 text-base sm:text-lg md:text-xl mt-6 mb-10 tracking-wider font-light">
          Tattoo Artist —{" "}
          <span className="text-ink-50 font-medium">Gaurav Saini</span>
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#booking"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-widest text-white bg-neon-red neon-glow hover:bg-red-600 transition-all animate-pulse-glow neon-hover"
            data-ocid="hero.primary_button"
          >
            Book Appointment
          </a>
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-widest text-ink-50 neon-border hover:bg-neon-red/10 transition-all neon-hover"
            data-ocid="hero.secondary_button"
          >
            View Portfolio
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-ink-200 text-xs uppercase tracking-widest">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 text-neon-red" />
      </div>
    </section>
  );
}

// ── Portfolio ─────────────────────────────────────────────────────────────────
function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  useScrollReveal();

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="py-24 bg-ink-800 section-layer"
      data-ocid="portfolio.section"
    >
      {/* Depth layer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,42,42,0.05) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-[1] max-w-6xl mx-auto px-4 sm:px-6">
        <ParallaxLayer speed={0.05}>
          <div className="text-center mb-14">
            <p className="text-neon-red text-xs uppercase tracking-[0.4em] mb-3 font-medium">
              Our Work
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink-50 uppercase">
              OUR TATTOOS
            </h2>
            <div
              className="mt-4 mx-auto w-16 h-0.5 bg-neon-red"
              style={{ boxShadow: "0 0 10px rgba(255,42,42,0.8)" }}
            />
          </div>
        </ParallaxLayer>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-200 neon-hover ${
                activeCategory === cat
                  ? "bg-neon-red text-white neon-glow shadow-[0_0_16px_rgba(255,42,42,0.6)]"
                  : "bg-ink-600 text-ink-100 border border-ink-300 hover:border-neon-red hover:text-neon-red hover:shadow-[0_0_10px_rgba(255,42,42,0.3)]"
              }`}
              data-ocid="portfolio.tab"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 transition-all duration-300">
          {filtered.map((item, index) => (
            <TiltCard
              key={item.id}
              as="button"
              maxAngle={8}
              className="relative group cursor-pointer rounded-lg overflow-hidden text-left w-full card-depth reveal"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                transitionDelay: `${index * 100}ms`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 20px rgba(255,42,42,0.5), 0 8px 32px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,42,42,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 0 1px transparent";
              }}
              onClick={() => setLightboxItem(item)}
              dataOcid={`portfolio.item.${index + 1}`}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.15]"
                />
              </div>
              {/* Slide-up overlay */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out p-4 flex flex-col justify-end"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)",
                    top: "30%",
                  }}
                >
                  <span className="text-ink-50 text-sm font-semibold translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-100 drop-shadow-md">
                    {item.title}
                  </span>
                </div>
              </div>
              {/* Center zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 bg-neon-red/80 rounded-full p-2.5 shadow-lg">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </div>
              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <span className="bg-neon-red/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide transition-shadow duration-300 group-hover:shadow-[0_0_12px_rgba(255,42,42,0.8)]">
                  {item.category}
                </span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog
        open={!!lightboxItem}
        onOpenChange={(open) => !open && setLightboxItem(null)}
      >
        <DialogContent
          className="max-w-2xl p-0 bg-ink-800 border-ink-300 overflow-hidden"
          data-ocid="portfolio.modal"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            className="absolute top-3 right-3 z-10 text-ink-50 bg-black/60 rounded-full p-1.5 hover:bg-neon-red/80 transition-colors neon-hover"
            aria-label="Close"
            data-ocid="portfolio.close_button"
          >
            <X className="w-5 h-5" />
          </button>
          {lightboxItem && (
            <div>
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="w-full object-cover max-h-[70vh]"
              />
              <div className="p-4 flex items-center justify-between">
                <p className="font-display text-lg text-ink-50 font-semibold">
                  {lightboxItem.title}
                </p>
                <span className="bg-neon-red/90 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
                  {lightboxItem.category}
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────
function AboutSection() {
  useScrollReveal();
  const skills = [
    "Black & Grey Realism",
    "Tribal & Geometric",
    "Fine Line & Minimal",
    "Custom Illustrations",
    "Cover-ups & Reworks",
  ];

  const stats = [
    { value: "8+", label: "Years Experience" },
    { value: "500+", label: "Tattoos Done" },
    { value: "100%", label: "Custom Designs" },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-ink-900 section-layer"
      data-ocid="about.section"
    >
      {/* Depth layer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 80% 50%, rgba(255,42,42,0.05) 0%, transparent 65%)",
        }}
      />
      <div className="relative z-[1] max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <ParallaxLayer speed={0.04}>
            <div className="relative reveal reveal-left">
              <div
                className="aspect-[4/5] rounded-2xl overflow-hidden relative"
                style={{
                  background:
                    "linear-gradient(135deg, #1A1A1C 0%, #111113 50%, #2A2A2D 100%)",
                  border: "1px solid #333338",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-40 h-40 rounded-full border-2 opacity-20"
                    style={{
                      borderColor: "#FF2A2A",
                      boxShadow: "0 0 40px rgba(255,42,42,0.3)",
                    }}
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-64 h-64 rounded-full border opacity-10"
                    style={{ borderColor: "#FF2A2A" }}
                  />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span
                    className="font-display text-8xl font-bold"
                    style={{
                      color: "#FF2A2A",
                      textShadow: "0 0 30px rgba(255,42,42,0.6)",
                    }}
                  >
                    GS
                  </span>
                  <span className="text-ink-200 text-sm uppercase tracking-widest">
                    Gaurav Saini
                  </span>
                </div>
                <div
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #FF2A2A, transparent)",
                  }}
                />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-neon-red rounded-xl px-5 py-3 text-center neon-glow">
                <p className="text-white font-display font-bold text-2xl">8+</p>
                <p className="text-white/80 text-xs uppercase tracking-wider">
                  Years
                </p>
              </div>
            </div>
          </ParallaxLayer>

          {/* Right */}
          <ParallaxLayer speed={0.07}>
            <div className="reveal reveal-right">
              <p className="text-neon-red text-xs uppercase tracking-[0.4em] mb-3 font-medium">
                Our Artist
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink-50 uppercase mb-6">
                About
                <br />
                <span style={{ color: "#FF2A2A" }}>Gaurav Saini</span>
              </h2>
              <p className="text-ink-100 leading-relaxed mb-5">
                With over 8 years of experience in the art of tattooing, Gaurav
                Saini has established himself as one of the most sought-after
                tattoo artists in the region. His passion for detail and
                artistic vision bring every client's dream tattoo to life.
              </p>
              <p className="text-ink-100 leading-relaxed mb-8">
                Specializing in Realism, Tribal, and Custom designs, Gaurav
                combines traditional techniques with modern artistry to create
                timeless pieces that tell your unique story.
              </p>

              <ul className="space-y-2.5 mb-10">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-ink-100 text-sm"
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{
                        background: "#FF2A2A",
                        boxShadow: "0 0 6px rgba(255,42,42,0.7)",
                      }}
                    />
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-4">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="text-center p-4 rounded-xl bg-ink-700 border border-ink-300"
                  >
                    <p
                      className="font-display font-bold text-2xl sm:text-3xl"
                      style={{ color: "#FF2A2A" }}
                    >
                      {s.value}
                    </p>
                    <p className="text-ink-200 text-xs mt-1 uppercase tracking-wide">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}

// ── Booking ───────────────────────────────────────────────────────────────────
function BookingSection() {
  useScrollReveal();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tattooIdea, setTattooIdea] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !tattooIdea || !preferredDate) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    toast.success("Appointment request sent! We'll contact you soon.");
    setIsSubmitting(false);
  };

  return (
    <section
      id="booking"
      className="py-24 bg-ink-800 section-layer"
      data-ocid="booking.section"
    >
      {/* Depth layer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(ellipse 60% 70% at 50% 100%, rgba(255,42,42,0.05) 0%, transparent 65%)",
        }}
      />
      <div className="relative z-[1] max-w-3xl mx-auto px-4 sm:px-6">
        <ParallaxLayer speed={0.05}>
          <div className="text-center mb-14">
            <p className="text-neon-red text-xs uppercase tracking-[0.4em] mb-3 font-medium">
              Get Inked
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink-50 uppercase">
              Book Your Session
            </h2>
            <div
              className="mt-4 mx-auto w-16 h-0.5 bg-neon-red"
              style={{ boxShadow: "0 0 10px rgba(255,42,42,0.8)" }}
            />
          </div>
        </ParallaxLayer>

        <div
          className="rounded-2xl p-8 md:p-10 reveal"
          style={{
            background: "rgba(17,17,19,0.7)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.07)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          }}
        >
          {submitted ? (
            <div
              className="text-center py-12"
              data-ocid="booking.success_state"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{
                  background: "rgba(255,42,42,0.15)",
                  border: "2px solid #FF2A2A",
                  boxShadow: "0 0 20px rgba(255,42,42,0.4)",
                }}
              >
                <CheckIcon />
              </div>
              <h3 className="font-display text-2xl text-ink-50 font-bold mb-3">
                Request Received!
              </h3>
              <p className="text-ink-100">
                Thank you,{" "}
                <span className="text-neon-red font-medium">{name}</span>. We'll
                reach out to you shortly to confirm your appointment.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-ink-100 text-xs uppercase tracking-widest mb-2 font-medium"
                  >
                    Full Name
                  </label>
                  <Input
                    id="booking-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="bg-ink-600 border-ink-300 text-ink-50 placeholder:text-ink-200 focus:border-neon-red focus:ring-neon-red/30 rounded-lg"
                    data-ocid="booking.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-ink-100 text-xs uppercase tracking-widest mb-2 font-medium"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="bg-ink-600 border-ink-300 text-ink-50 placeholder:text-ink-200 focus:border-neon-red focus:ring-neon-red/30 rounded-lg"
                    data-ocid="booking.input"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-idea"
                  className="block text-ink-100 text-xs uppercase tracking-widest mb-2 font-medium"
                >
                  Tattoo Idea
                </label>
                <Textarea
                  id="booking-idea"
                  value={tattooIdea}
                  onChange={(e) => setTattooIdea(e.target.value)}
                  placeholder="Describe your tattoo idea, size, placement, style..."
                  rows={4}
                  className="bg-ink-600 border-ink-300 text-ink-50 placeholder:text-ink-200 focus:border-neon-red focus:ring-neon-red/30 rounded-lg resize-none"
                  data-ocid="booking.textarea"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-ink-100 text-xs uppercase tracking-widest mb-2 font-medium"
                >
                  Preferred Date
                </label>
                <Input
                  id="booking-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="bg-ink-600 border-ink-300 text-ink-50 focus:border-neon-red focus:ring-neon-red/30 rounded-lg"
                  data-ocid="booking.input"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-full text-sm font-semibold uppercase tracking-widest text-white bg-neon-red neon-glow hover:bg-red-600 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 neon-hover"
                data-ocid="booking.submit_button"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSubmitting ? "Sending..." : "Request Appointment"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
function ContactSection() {
  useScrollReveal();
  const cards = [
    {
      icon: <MapPin className="w-6 h-6" style={{ color: "#FF2A2A" }} />,
      title: "Our Location",
      content: (
        <p className="text-ink-100 text-sm leading-relaxed">
          InkBuzz Tattoo Studio
          <br />
          Shop No. 12, Main Market
          <br />
          Sector 15, Gurugram
          <br />
          Haryana 122001
        </p>
      ),
    },
    {
      icon: <Phone className="w-6 h-6" style={{ color: "#FF2A2A" }} />,
      title: "WhatsApp / Call",
      content: (
        <div>
          <p className="text-ink-100 text-sm mb-4">+91 98765 43210</p>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all neon-hover"
            style={{
              background: "#25D366",
              boxShadow: "0 0 12px rgba(37,211,102,0.4)",
            }}
            data-ocid="contact.primary_button"
          >
            <WhatsAppIcon />
            Message on WhatsApp
          </a>
        </div>
      ),
    },
    {
      icon: <Clock className="w-6 h-6" style={{ color: "#FF2A2A" }} />,
      title: "Working Hours",
      content: (
        <div className="text-ink-100 text-sm space-y-2">
          <div className="flex justify-between">
            <span>Mon — Sat</span>
            <span className="text-ink-50">10:00 AM — 8:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span>Sunday</span>
            <span style={{ color: "#FF2A2A" }}>By Appointment</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-ink-900 section-layer"
      data-ocid="contact.section"
    >
      {/* Depth layer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(ellipse 60% 50% at 20% 50%, rgba(255,42,42,0.05) 0%, transparent 65%)",
        }}
      />
      <div className="relative z-[1] max-w-6xl mx-auto px-4 sm:px-6">
        <ParallaxLayer speed={0.05}>
          <div className="text-center mb-14">
            <p className="text-neon-red text-xs uppercase tracking-[0.4em] mb-3 font-medium">
              Reach Us
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink-50 uppercase">
              Contact Us
            </h2>
            <div
              className="mt-4 mx-auto w-16 h-0.5 bg-neon-red"
              style={{ boxShadow: "0 0 10px rgba(255,42,42,0.8)" }}
            />
          </div>
        </ParallaxLayer>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <TiltCard
              key={card.title}
              maxAngle={6}
              className="rounded-xl p-6 flex flex-col gap-4 reveal"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                transitionDelay: `${index * 120}ms`,
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(255,42,42,0.1)",
                  border: "1px solid rgba(255,42,42,0.3)",
                }}
              >
                {card.icon}
              </div>
              <h3 className="text-ink-50 font-semibold text-base uppercase tracking-wide">
                {card.title}
              </h3>
              {card.content}
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const links = [
    { label: "Home", href: "#home" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Booking", href: "#booking" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer
      className="bg-ink-900 border-t-2"
      style={{
        borderColor: "#FF2A2A",
        boxShadow: "0 -2px 20px rgba(255,42,42,0.2)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <NeedleIcon />
              <span className="font-display font-bold text-lg text-ink-50 tracking-wide">
                InkBuzz Tattoo
              </span>
            </div>
            <p className="text-ink-200 text-sm leading-relaxed">
              Premium tattoo artistry by Gaurav Saini. Creating timeless ink
              that tells your unique story.
            </p>
          </div>

          <div>
            <h4 className="text-ink-50 text-xs uppercase tracking-widest font-semibold mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-ink-200 text-sm hover:text-neon-red transition-colors flex items-center gap-2 neon-hover"
                    data-ocid="footer.link"
                  >
                    <span className="w-1 h-1 rounded-full bg-neon-red" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-ink-50 text-xs uppercase tracking-widest font-semibold mb-5">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {[
                {
                  href: "#",
                  icon: <Instagram className="w-5 h-5" />,
                  label: "Instagram",
                },
                {
                  href: "#",
                  icon: <Facebook className="w-5 h-5" />,
                  label: "Facebook",
                },
                {
                  href: "#",
                  icon: <Twitter className="w-5 h-5" />,
                  label: "Twitter",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-ink-200 hover:text-neon-red transition-all neon-hover"
                  style={{ background: "#1A1A1C", border: "1px solid #333338" }}
                  data-ocid="footer.link"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <div className="mt-6">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-ink-200 hover:text-green-400 transition-colors neon-hover"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-ink-300/30 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ink-300 text-sm">
            © {year} InkBuzz Tattoo. All Rights Reserved.
          </p>
          <p className="text-ink-300 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-red hover:underline neon-hover"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-ink-900">
      <GlowCursor />
      <Toaster theme="dark" />
      <Navbar />
      <main>
        <HeroSection />
        <PortfolioSection />
        <AboutSection />
        <BookingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
