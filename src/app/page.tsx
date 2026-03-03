"use client";

import { useEffect } from "react";

/* ─────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────── */

const features = [
  {
    icon: "\u{1F3CB}\uFE0F",
    title: "Personal Training",
    description:
      "One-on-one sessions with certified trainers who craft bespoke programs tailored to your goals, form, and timeline.",
  },
  {
    icon: "\u{1F525}",
    title: "Group Classes",
    description:
      "From HIIT to yoga, our 40+ weekly classes keep you challenged, motivated, and surrounded by a driven community.",
  },
  {
    icon: "\u{1F957}",
    title: "Nutrition Plans",
    description:
      "Fuel your transformation with science-backed meal plans designed by registered dietitians for lasting results.",
  },
  {
    icon: "\u{1F9D6}",
    title: "Recovery & Spa",
    description:
      "Cold plunge pools, infrared saunas, and sports massage — everything your body needs to rebuild stronger.",
  },
];

const plans = [
  {
    name: "Basic",
    price: 29,
    popular: false,
    features: [
      "Full gym access",
      "Locker & showers",
      "Free WiFi",
      "2 group classes / week",
    ],
  },
  {
    name: "Pro",
    price: 59,
    popular: true,
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "1 PT session / month",
      "Nutrition consultation",
      "Sauna access",
    ],
  },
  {
    name: "Elite",
    price: 99,
    popular: false,
    features: [
      "Everything in Pro",
      "4 PT sessions / month",
      "Custom meal plans",
      "Recovery spa access",
      "Priority booking",
      "Guest passes (2/mo)",
    ],
  },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Lost 30 lbs in 5 months",
    quote:
      "Apex completely changed my relationship with fitness. The trainers actually care about your progress and the community keeps you accountable.",
    stars: 5,
  },
  {
    name: "James Okonkwo",
    role: "Competitive powerlifter",
    quote:
      "Best equipped gym I\u2019ve trained at. The coaching staff knows their stuff, and the recovery spa is a game-changer for meet prep.",
    stars: 5,
  },
  {
    name: "Priya Sharma",
    role: "Marathon runner",
    quote:
      "The group classes are electric. I switched from a big-box gym and the difference in energy, equipment, and expertise is night and day.",
    stars: 5,
  },
];

const footerLinks = [
  { label: "Classes", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#cta" },
];

const socialIcons = [
  { label: "Instagram", icon: "IG", href: "#" },
  { label: "Twitter / X", icon: "X", href: "#" },
  { label: "YouTube", icon: "YT", href: "#" },
];

/* ─────────────────────────────────────────────
   COMPONENT
   ───────────────────────────────────────────── */

export default function Home() {
  /* ── Scroll-reveal observer ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  /* ── Render ── */
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* ━━━━━━━━━━━━━━━━━ NAV ━━━━━━━━━━━━━━━━━ */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-[var(--font-outfit)] text-2xl font-extrabold tracking-tight"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            APEX<span className="gradient-text">FITNESS</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {["Features", "Pricing", "Testimonials"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white"
              >
                {item}
              </a>
            ))}
            <a
              href="#cta"
              className="gradient-accent rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:shadow-[0_0_24px_rgba(255,94,26,0.35)]"
            >
              Join Now
            </a>
          </div>

          {/* Mobile menu button (visual only -- keeps the build simple) */}
          <button
            className="flex flex-col gap-1.5 md:hidden"
            aria-label="Menu"
          >
            <span className="h-0.5 w-6 rounded bg-white/80" />
            <span className="h-0.5 w-6 rounded bg-white/80" />
            <span className="h-0.5 w-4 rounded bg-white/80" />
          </button>
        </div>
      </nav>

      {/* ━━━━━━━━━━━━━━━━━ HERO ━━━━━━━━━━━━━━━━━ */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
        {/* Decorative glows */}
        <div className="hero-glow pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2">
          <div className="h-[600px] w-[600px] rounded-full bg-gradient-to-br from-[#ff5e1a]/20 to-[#ff2d2d]/10 blur-[120px]" />
        </div>
        <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#ff5e1a]/[0.07] blur-[100px]" />
        <div className="pointer-events-none absolute -left-32 bottom-20 h-72 w-72 rounded-full bg-[#ff2d2d]/[0.05] blur-[100px]" />

        {/* Grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/70 backdrop-blur-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-[#ff5e1a] shadow-[0_0_8px_rgba(255,94,26,0.6)]" />
            Now Open — Downtown Location
          </div>

          <h1
            className="reveal reveal-delay-1 mb-6 text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            PUSH YOUR
            <br />
            <span className="gradient-text">LIMITS</span>
          </h1>

          <p className="reveal reveal-delay-2 mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/60 sm:text-xl">
            Where determination meets world-class facilities. Unlock your peak
            potential with elite coaching, cutting-edge equipment, and a
            community that drives results.
          </p>

          <div className="reveal reveal-delay-3 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#pricing"
              className="btn-glow gradient-accent inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-bold text-white shadow-lg shadow-[#ff5e1a]/20"
            >
              Start Your Journey
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white/80 transition-all duration-200 hover:border-white/20 hover:bg-white/10"
            >
              Explore Features
            </a>
          </div>

          {/* Stats row */}
          <div className="reveal reveal-delay-4 mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { value: "10K+", label: "Active Members" },
              { value: "50+", label: "Expert Trainers" },
              { value: "40+", label: "Weekly Classes" },
              { value: "98%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p
                  className="text-3xl font-extrabold gradient-text sm:text-4xl"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-10 w-6 rounded-full border-2 border-white/20 p-1">
            <div className="mx-auto h-2 w-1 rounded-full bg-white/40" />
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━ FEATURES ━━━━━━━━━━━━━━━━━ */}
      <section id="features" className="relative px-6 py-28 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-4 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#ff5e1a]">
              What We Offer
            </span>
          </div>
          <h2
            className="reveal reveal-delay-1 mb-6 text-center text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Everything You Need to{" "}
            <span className="gradient-text">Succeed</span>
          </h2>
          <p className="reveal reveal-delay-2 mx-auto mb-16 max-w-2xl text-center text-lg text-white/50">
            A comprehensive fitness ecosystem designed around your goals, backed
            by science and delivered with passion.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`reveal reveal-delay-${i + 1} card-shimmer group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.04] hover:shadow-[0_8px_40px_rgba(255,94,26,0.08)]`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5e1a]/15 to-[#ff2d2d]/10 text-3xl transition-transform duration-300 group-hover:scale-110">
                  {f.icon}
                </div>
                <h3
                  className="mb-3 text-xl font-bold"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/50">
                  {f.description}
                </p>
                {/* Corner accent */}
                <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-[#ff5e1a]/[0.04] blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━ PRICING ━━━━━━━━━━━━━━━━━ */}
      <section id="pricing" className="relative px-6 py-28 lg:py-36">
        {/* Background accent glow */}
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[1px] w-full max-w-4xl bg-gradient-to-r from-transparent via-[#ff5e1a]/30 to-transparent" />

        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-4 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#ff5e1a]">
              Membership
            </span>
          </div>
          <h2
            className="reveal reveal-delay-1 mb-6 text-center text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Choose Your <span className="gradient-text">Plan</span>
          </h2>
          <p className="reveal reveal-delay-2 mx-auto mb-16 max-w-2xl text-center text-lg text-white/50">
            No contracts. No hidden fees. Cancel anytime. Start with a 7-day
            free trial on any plan.
          </p>

          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`reveal reveal-delay-${i + 1} card-shimmer group relative overflow-hidden rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                  plan.popular
                    ? "border-[#ff5e1a]/40 bg-gradient-to-b from-[#ff5e1a]/[0.06] to-transparent shadow-[0_0_60px_rgba(255,94,26,0.08)]"
                    : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]"
                }`}
              >
                {plan.popular && (
                  <div className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-[#ff5e1a] to-[#ff2d2d] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </div>
                )}
                <h3
                  className="mb-1 text-lg font-bold text-white/80"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {plan.name}
                </h3>
                <div className="mb-6 flex items-end gap-1">
                  <span
                    className={`text-5xl font-black ${plan.popular ? "gradient-text" : "text-white"}`}
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    ${plan.price}
                  </span>
                  <span className="mb-1.5 text-sm text-white/40">/month</span>
                </div>

                <ul className="mb-8 space-y-3">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-white/60"
                    >
                      <svg
                        className={`mt-0.5 h-4 w-4 shrink-0 ${plan.popular ? "text-[#ff5e1a]" : "text-white/30"}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>

                <a
                  href="#cta"
                  className={`block w-full rounded-full py-3.5 text-center text-sm font-bold transition-all duration-200 ${
                    plan.popular
                      ? "gradient-accent text-white shadow-lg shadow-[#ff5e1a]/20 hover:shadow-[#ff5e1a]/40 hover:scale-[1.02]"
                      : "border border-white/10 bg-white/5 text-white/80 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━ TESTIMONIALS ━━━━━━━━━━━━━━━━━ */}
      <section id="testimonials" className="relative px-6 py-28 lg:py-36">
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[1px] w-full max-w-4xl bg-gradient-to-r from-transparent via-[#ff5e1a]/30 to-transparent" />

        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-4 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#ff5e1a]">
              Testimonials
            </span>
          </div>
          <h2
            className="reveal reveal-delay-1 mb-6 text-center text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Real People, Real{" "}
            <span className="gradient-text">Results</span>
          </h2>
          <p className="reveal reveal-delay-2 mx-auto mb-16 max-w-2xl text-center text-lg text-white/50">
            Don&apos;t just take our word for it. Hear from members who
            transformed their lives at Apex.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`reveal reveal-delay-${i + 1} card-shimmer group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.04]`}
              >
                {/* Quote mark */}
                <div className="mb-4 text-4xl font-black leading-none text-[#ff5e1a]/20">&ldquo;</div>
                <p className="mb-6 text-[15px] leading-relaxed text-white/60">
                  {t.quote}
                </p>
                <div className="stars mb-3 text-sm">
                  {"★".repeat(t.stars)}
                </div>
                <div>
                  <p className="text-sm font-bold text-white/90">{t.name}</p>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━ CTA ━━━━━━━━━━━━━━━━━ */}
      <section id="cta" className="relative px-6 py-28 lg:py-36">
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[1px] w-full max-w-4xl bg-gradient-to-r from-transparent via-[#ff5e1a]/30 to-transparent" />

        <div className="mx-auto max-w-4xl">
          <div className="reveal relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-10 sm:p-16 text-center">
            {/* Glow */}
            <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-48 w-96 rounded-full bg-[#ff5e1a]/10 blur-[100px]" />

            <h2
              className="reveal reveal-delay-1 relative mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Ready to{" "}
              <span className="gradient-text">Transform?</span>
            </h2>
            <p className="reveal reveal-delay-2 relative mx-auto mb-10 max-w-lg text-lg text-white/50">
              Join 10,000+ members who chose to stop wishing and start working.
              Your first week is on us.
            </p>

            <div className="reveal reveal-delay-3 relative mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm text-white placeholder-white/30 transition-colors duration-200 focus:border-[#ff5e1a]/50 focus:bg-white/[0.07]"
              />
              <button className="btn-glow gradient-accent whitespace-nowrap rounded-full px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#ff5e1a]/20">
                Claim Free Trial
              </button>
            </div>

            <p className="reveal reveal-delay-4 relative mt-4 text-xs text-white/30">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━ FOOTER ━━━━━━━━━━━━━━━━━ */}
      <footer className="border-t border-white/5 px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
            {/* Brand */}
            <div className="text-center md:text-left">
              <a
                href="#"
                className="text-2xl font-extrabold tracking-tight"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                APEX<span className="gradient-text">FITNESS</span>
              </a>
              <p className="mt-2 max-w-xs text-sm text-white/30">
                Premium fitness experiences, designed to push boundaries and
                build champions.
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-8">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/40 transition-colors duration-200 hover:text-white/80"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-4">
              {socialIcons.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-bold text-white/50 transition-all duration-200 hover:border-[#ff5e1a]/40 hover:bg-[#ff5e1a]/10 hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
            <p className="text-xs text-white/25">
              &copy; {new Date().getFullYear()} Apex Fitness. All rights
              reserved.
            </p>
            <p className="text-xs text-white/25">
              Designed by{" "}
              <span className="font-semibold text-white/40">Dark Matter</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
