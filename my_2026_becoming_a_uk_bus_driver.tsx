import React, { useState, useEffect, useRef } from 'react';

// Palette tokens matching Modern Heritage / classic British transport signage
const COLORS = {
  teal: '#0F5C66',
  tealDark: '#0A424A',
  oxblood: '#6B1D2A',
  oxbloodLight: '#872838',
  cream: '#F5F1E8',
  creamDark: '#EBE5D7',
  charcoal: '#23292E',
  amber: '#D4A037',
};

// Exact milestone data in order with exact user wording
const MILESTONES = [
  {
    stop: 1,
    code: 'STOP 01',
    month: 'January 2026',
    title: 'Applying for the Provisional PCV Licence',
    description:
      'Submitted the D2/D4 application forms and medical exam to get the provisional bus entitlement, marking the official start of the career switch.',
    badge: '1 medical exam completed',
    metricValue: '1',
    metricLabel: 'Medical Exam',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="12" y1="12" x2="12" y2="18" />
        <line x1="9" y1="15" x2="15" y2="15" />
      </svg>
    ),
  },
  {
    stop: 2,
    code: 'STOP 02',
    month: 'February 2026',
    title: 'Booking the Theory Tests',
    description:
      'With the provisional licence approved, booked the first Driver CPC theory tests and started daily revision on the Highway Code and bus rules.',
    badge: '2 theory tests scheduled',
    metricValue: '2',
    metricLabel: 'Tests Scheduled',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M9 16l2 2 4-4" />
      </svg>
    ),
  },
  {
    stop: 3,
    code: 'STOP 03',
    month: 'March 2026',
    title: 'Passing Driver CPC Part 1 & Part 2',
    description:
      'Cleared the multiple-choice, hazard perception, and case studies tests, unlocking eligibility for practical training on a full-size bus.',
    badge: '3 theory modules passed',
    metricValue: '3',
    metricLabel: 'Modules Passed',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        <path d="M9.5 8l1.7 1.7L14.5 6.3" />
      </svg>
    ),
  },
  {
    stop: 4,
    code: 'STOP 04',
    month: 'May 2026',
    title: 'Starting Practical Bus Training & Passing Part 3a',
    description:
      'Got behind the wheel of a 12-metre bus for the first time and passed the off-road reversing manoeuvre test.',
    badge: '25 hours of training logged',
    metricValue: '25h',
    metricLabel: 'Training Logged',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 14.5V21" />
        <path d="M9.8 10.8L4.5 8.5" />
        <path d="M14.2 10.8l5.3-2.3" />
      </svg>
    ),
  },
  {
    stop: 5,
    code: 'STOP 05',
    month: 'July 2026',
    title: 'Passing the Part 3b On-Road Driving Test',
    description:
      'Navigated city traffic, roundabouts, and "show me, tell me" safety checks to pass the main practical driving exam.',
    badge: '1st attempt pass',
    metricValue: '1st',
    metricLabel: 'Attempt Pass',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L4 7v6c0 5.5 3.4 10.3 8 11 4.6-.7 8-5.5 8-11V7l-8-5z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    stop: 6,
    code: 'STOP 06',
    month: 'July 2026',
    title: 'Passing Driver CPC Part 4',
    description:
      'Completed the practical vehicle safety, accessibility, and emergency procedures demonstration to earn the Driver Qualification Card.',
    badge: '4th and final CPC module complete',
    metricValue: '4/4',
    metricLabel: 'CPC Modules',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <circle cx="8" cy="12" r="2" />
        <path d="M14 10h4" />
        <path d="M14 14h4" />
      </svg>
    ),
  },
  {
    stop: 7,
    code: 'TERMINUS',
    month: 'August 2026',
    title: 'First Day on the Route',
    description:
      'Started work with a local bus operator, learned the depot routes, and welcomed the very first passengers on board.',
    badge: '1st paid shift',
    metricValue: '1st',
    metricLabel: 'Paid Shift',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <path d="M4 11h16" />
        <circle cx="8" cy="14" r="1" fill="currentColor" />
        <circle cx="16" cy="14" r="1" fill="currentColor" />
        <path d="M7 17v3" />
        <path d="M17 17v3" />
        <path d="M6 7h12" />
      </svg>
    ),
  },
];

export default function App() {
  const [activeSection, setActiveSection] = useState(0); // 0 = hero, 1-7 = stops, 8 = closing
  const [visibleSections, setVisibleSections] = useState({ 0: true });
  const sectionRefs = useRef([]);

  // Inject Google Fonts cleanly on mount
  useEffect(() => {
    const linkId = 'uk-bus-heritage-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Track active section and trigger smooth entrance animations with IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setActiveSection(idx);
            setVisibleSections((prev) => ({ ...prev, [idx]: true }));
          }
        });
      },
      {
        rootMargin: '-25% 0px -25% 0px',
        threshold: 0.25,
      }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (index) => {
    const el = sectionRefs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden antialiased selection:bg-[#6B1D2A] selection:text-[#F5F1E8]"
      style={{
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        backgroundColor: COLORS.cream,
        color: COLORS.charcoal,
      }}
    >
      {/* Inline styling for subtle heritage typography & keyframes */}
      <style>{`
        .font-display {
          font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(6px); }
        }
        .animate-float {
          animation: floatSlow 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* Top Route Status Bar (Minimal, Mobile-First) */}
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 backdrop-blur-md border-b"
        style={{
          backgroundColor:
            activeSection === 0
              ? 'rgba(15, 92, 102, 0.85)'
              : activeSection === 8
              ? 'rgba(35, 41, 46, 0.9)'
              : 'rgba(245, 241, 232, 0.92)',
          borderColor:
            activeSection === 0 || activeSection === 8
              ? 'rgba(245, 241, 232, 0.14)'
              : 'rgba(15, 92, 102, 0.15)',
          color:
            activeSection === 0 || activeSection === 8
              ? COLORS.cream
              : COLORS.charcoal,
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <button
            onClick={() => scrollToSection(0)}
            className="flex items-center gap-2.5 text-left focus:outline-none group"
            aria-label="Back to top"
          >
            {/* Classic British Roundel-inspired badge */}
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 font-display font-bold text-xs tracking-tight transition-transform group-hover:scale-105"
              style={{
                borderColor: COLORS.amber,
                backgroundColor: COLORS.oxblood,
                color: COLORS.cream,
              }}
            >
              26
            </span>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight truncate max-w-[190px] sm:max-w-none">
              UK Bus Driver Journey
            </span>
          </button>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
            <span
              className="px-2.5 py-1 rounded-full font-display uppercase tracking-wider text-[11px] sm:text-xs"
              style={{
                backgroundColor:
                  activeSection >= 1 && activeSection <= 7
                    ? COLORS.teal
                    : 'rgba(212, 160, 55, 0.2)',
                color:
                  activeSection >= 1 && activeSection <= 7
                    ? COLORS.cream
                    : activeSection === 0 || activeSection === 8
                    ? COLORS.amber
                    : COLORS.teal,
              }}
            >
              {activeSection === 0
                ? 'Departure'
                : activeSection === 8
                ? 'Journey Complete'
                : `Stop ${activeSection} of 7`}
            </span>
          </div>
        </div>
      </header>

      {/* Fixed Vertical Route Progress Indicator (Desktop Right Edge & Compact Mobile Pill) */}
      <nav
        aria-label="Route stops navigation"
        className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2 sm:gap-3"
      >
        {/* Connecting vertical route line */}
        <div
          className="hidden sm:block absolute top-3 bottom-3 w-[2px] -z-10"
          style={{
            backgroundColor:
              activeSection === 0 || activeSection === 8
                ? 'rgba(245, 241, 232, 0.25)'
                : 'rgba(15, 92, 102, 0.2)',
          }}
        />
        {MILESTONES.map((m) => {
          const isActive = activeSection === m.stop;
          const isPassed = activeSection > m.stop;
          return (
            <button
              key={m.stop}
              onClick={() => scrollToSection(m.stop)}
              title={`Stop ${m.stop}: ${m.title}`}
              aria-label={`Jump to Stop ${m.stop}: ${m.title}`}
              className="group relative flex items-center justify-end focus:outline-none p-1"
            >
              {/* Hover label on desktop */}
              <span
                className="hidden md:block mr-3 px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap opacity-0 translate-x-2 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-sm"
                style={{
                  backgroundColor: COLORS.charcoal,
                  color: COLORS.cream,
                }}
              >
                {m.stop}. {m.month}
              </span>

              {/* Route stop dot */}
              <span
                className="flex items-center justify-center rounded-full transition-all duration-300 border-2"
                style={{
                  width: isActive ? '26px' : '16px',
                  height: isActive ? '26px' : '16px',
                  backgroundColor: isActive
                    ? COLORS.oxblood
                    : isPassed
                    ? COLORS.amber
                    : COLORS.cream,
                  borderColor: isActive
                    ? COLORS.amber
                    : isPassed
                    ? COLORS.amber
                    : activeSection === 0 || activeSection === 8
                    ? 'rgba(245, 241, 232, 0.6)'
                    : COLORS.teal,
                  color: isActive ? COLORS.cream : COLORS.charcoal,
                }}
              >
                {isActive && (
                  <span className="font-display font-bold text-[11px] leading-none">
                    {m.stop}
                  </span>
                )}
                {!isActive && isPassed && (
                  <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M2.5 6l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ========================= HERO SECTION ========================= */}
      <section
        ref={(el) => (sectionRefs.current[0] = el)}
        data-index={0}
        className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 pt-20 pb-14 text-center overflow-hidden"
        style={{ backgroundColor: COLORS.teal, color: COLORS.cream }}
      >
        {/* Subtle British bus route-line SVG background motif */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.11] pointer-events-none"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-50 620 C 220 620, 260 220, 560 220 C 860 220, 900 520, 1260 520"
            stroke="#F5F1E8"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M-50 480 C 180 480, 320 680, 660 540 C 940 420, 980 160, 1260 160"
            stroke="#D4A037"
            strokeWidth="6"
            strokeDasharray="16 18"
            strokeLinecap="round"
          />
          <circle cx="560" cy="220" r="24" fill="#F5F1E8" />
          <circle cx="560" cy="220" r="10" fill="#0F5C66" />
          <circle cx="240" cy="480" r="18" fill="#D4A037" />
          <circle cx="940" cy="420" r="18" fill="#D4A037" />
        </svg>

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          {/* Heritage signage pill */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-display font-bold uppercase tracking-widest mb-6 border"
            style={{
              backgroundColor: 'rgba(107, 29, 42, 0.9)',
              borderColor: COLORS.amber,
              color: COLORS.cream,
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: COLORS.amber }}
            />
            Year in Review • Route 2026
          </div>

          {/* Large year display */}
          <div
            className="font-display font-bold tracking-tighter leading-none select-none mb-2"
            style={{
              fontSize: 'clamp(4.8rem, 16vw, 9.5rem)',
              color: COLORS.cream,
            }}
          >
            2026
          </div>

          {/* Brass accent rule */}
          <div
            className="w-20 h-1.5 rounded-full mb-6"
            style={{ backgroundColor: COLORS.amber }}
          />

          <h1 className="font-display font-bold text-2xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-5">
            My 2026: Becoming a UK Bus Driver
          </h1>

          <p className="text-base sm:text-xl max-w-xl leading-relaxed opacity-90 mb-10">
            Seven stops from provisional PCV licence in January to welcoming my very first passengers on board in August.
          </p>

          {/* Route preview chips */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 text-xs sm:text-sm font-medium">
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20">
              Jan – Aug 2026
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20">
              7 Milestones
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20">
              PCV &amp; Driver CPC Qualified
            </span>
          </div>

          {/* Start Journey CTA */}
          <button
            onClick={() => scrollToSection(1)}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-display font-bold text-base sm:text-lg shadow-lg transition-transform hover:scale-105 active:scale-95 focus:outline-none"
            style={{
              backgroundColor: COLORS.oxblood,
              color: COLORS.cream,
              border: `2px solid ${COLORS.amber}`,
            }}
          >
            Start the Journey
            <svg
              className="w-5 h-5 animate-float"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </section>

      {/* ========================= 7 MILESTONE SECTIONS ========================= */}
      <main>
        {MILESTONES.map((milestone, idx) => {
          const sectionIndex = idx + 1;
          const isEven = idx % 2 === 1;
          const isVisible = !!visibleSections[sectionIndex];

          return (
            <section
              key={milestone.stop}
              ref={(el) => (sectionRefs.current[sectionIndex] = el)}
              data-index={sectionIndex}
              className="relative min-h-screen w-full flex items-center justify-center px-5 sm:px-8 md:px-12 py-24 overflow-hidden border-b"
              style={{
                backgroundColor: isEven ? COLORS.creamDark : COLORS.cream,
                borderColor: 'rgba(15, 92, 102, 0.12)',
              }}
            >
              {/* Left-side decorative route track */}
              <div
                className="hidden lg:flex flex-col items-center absolute left-10 xl:left-16 top-0 bottom-0 pointer-events-none"
                aria-hidden="true"
              >
                <div
                  className="w-1 flex-1"
                  style={{ backgroundColor: 'rgba(15, 92, 102, 0.2)' }}
                />
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm border-4 my-2 shadow-sm"
                  style={{
                    backgroundColor:
                      milestone.stop === 7 ? COLORS.oxblood : COLORS.teal,
                    borderColor: COLORS.amber,
                    color: COLORS.cream,
                  }}
                >
                  {milestone.stop}
                </div>
                <div
                  className="w-1 flex-1"
                  style={{ backgroundColor: 'rgba(15, 92, 102, 0.2)' }}
                />
              </div>

              <div
                className={`w-full max-w-4xl mx-auto pr-8 sm:pr-10 transition-all duration-700 ease-out ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Stop number & Month Header Row */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md font-display font-bold text-xs sm:text-sm uppercase tracking-widest"
                    style={{
                      backgroundColor: COLORS.teal,
                      color: COLORS.cream,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: COLORS.amber }}
                    />
                    {milestone.code}
                  </span>

                  <span
                    className="font-display font-bold text-sm sm:text-base uppercase tracking-wider px-3 py-1 rounded-md border"
                    style={{
                      color: COLORS.oxblood,
                      borderColor: 'rgba(107, 29, 42, 0.25)',
                      backgroundColor: 'rgba(107, 29, 42, 0.06)',
                    }}
                  >
                    {milestone.month}
                  </span>
                </div>

                {/* Main Milestone Card */}
                <div
                  className="rounded-2xl p-6 sm:p-10 md:p-12 shadow-sm border relative overflow-hidden"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderColor: 'rgba(15, 92, 102, 0.14)',
                  }}
                >
                  {/* Top oxblood heritage accent stripe */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1.5"
                    style={{
                      backgroundColor:
                        milestone.stop % 2 === 1 ? COLORS.oxblood : COLORS.teal,
                    }}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    {/* Text Content */}
                    <div className="md:col-span-8">
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className="inline-flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
                          style={{
                            backgroundColor: 'rgba(15, 92, 102, 0.1)',
                            color: COLORS.teal,
                          }}
                        >
                          {milestone.icon}
                        </span>
                        <span
                          className="text-xs sm:text-sm font-bold uppercase tracking-widest"
                          style={{ color: COLORS.amber }}
                        >
                          Milestone 0{milestone.stop}
                        </span>
                      </div>

                      <h2
                        className="font-display font-bold text-2xl sm:text-3xl md:text-4xl leading-tight mb-5"
                        style={{ color: COLORS.charcoal }}
                      >
                        {milestone.title}
                      </h2>

                      <p
                        className="text-base sm:text-lg md:text-xl leading-relaxed mb-7"
                        style={{ color: '#3E464C' }}
                      >
                        {milestone.description}
                      </p>

                      {/* Exact Highlight Badge */}
                      <div
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg font-display font-bold text-sm sm:text-base shadow-sm"
                        style={{
                          backgroundColor: COLORS.oxblood,
                          color: COLORS.cream,
                        }}
                      >
                        <svg
                          className="w-4 h-4 shrink-0"
                          style={{ color: COLORS.amber }}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{milestone.badge}</span>
                      </div>
                    </div>

                    {/* Right-side Big Metric Display (Classic Bus Blind aesthetic) */}
                    <div className="md:col-span-4 flex md:justify-end">
                      <div
                        className="w-full md:w-44 rounded-xl p-5 sm:p-6 flex md:flex-col items-center justify-between md:justify-center text-center border-2"
                        style={{
                          backgroundColor: COLORS.cream,
                          borderColor: COLORS.amber,
                        }}
                      >
                        <span
                          className="font-display font-bold tracking-tight leading-none"
                          style={{
                            fontSize: 'clamp(2.5rem, 6vw, 3.75rem)',
                            color: COLORS.oxblood,
                          }}
                        >
                          {milestone.metricValue}
                        </span>
                        <span
                          className="font-display font-bold text-xs sm:text-sm uppercase tracking-wider md:mt-2"
                          style={{ color: COLORS.teal }}
                        >
                          {milestone.metricLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Next Stop Button */}
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-medium opacity-70">
                    {milestone.stop < 7
                      ? `Next: ${MILESTONES[idx + 1].month}`
                      : 'End of Route'}
                  </span>
                  <button
                    onClick={() => scrollToSection(sectionIndex + 1)}
                    className="inline-flex items-center gap-2 text-sm font-display font-bold transition-colors hover:opacity-80 focus:outline-none"
                    style={{ color: COLORS.teal }}
                  >
                    {milestone.stop < 7
                      ? `Continue to Stop ${milestone.stop + 1}`
                      : 'Finish Journey'}
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {/* ========================= CLOSING SECTION ========================= */}
      <section
        ref={(el) => (sectionRefs.current[8] = el)}
        data-index={8}
        className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 py-24 text-center overflow-hidden"
        style={{ backgroundColor: COLORS.charcoal, color: COLORS.cream }}
      >
        {/* Subtle bottom brass trim */}
        <div
          className="absolute bottom-0 left-0 right-0 h-2"
          style={{ backgroundColor: COLORS.amber }}
        />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-8 border-2"
            style={{
              backgroundColor: COLORS.oxblood,
              borderColor: COLORS.amber,
              color: COLORS.cream,
            }}
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>

          <span
            className="font-display font-bold text-xs sm:text-sm uppercase tracking-widest mb-4"
            style={{ color: COLORS.amber }}
          >
            Terminus • August 2026
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight mb-6">
            Thank You for Riding Along
          </h2>

          <p className="text-base sm:text-xl leading-relaxed opacity-85 mb-10 max-w-xl">
            From submitting the D2/D4 forms in January to pulling out of the depot for my first paid shift in August—thank you for following my 2026 journey to becoming a qualified UK bus driver.
          </p>

          {/* Summary Strip */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-md mb-12 py-5 px-4 rounded-xl bg-white/5 border border-white/10">
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl" style={{ color: COLORS.amber }}>
                8
              </div>
              <div className="text-xs uppercase tracking-wider opacity-75 mt-1">
                Months
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl" style={{ color: COLORS.amber }}>
                7
              </div>
              <div className="text-xs uppercase tracking-wider opacity-75 mt-1">
                Stops
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl" style={{ color: COLORS.amber }}>
                4/4
              </div>
              <div className="text-xs uppercase tracking-wider opacity-75 mt-1">
                CPC Passed
              </div>
            </div>
          </div>

          <button
            onClick={() => scrollToSection(0)}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-display font-bold text-base sm:text-lg shadow-lg transition-transform hover:scale-105 active:scale-95 focus:outline-none"
            style={{
              backgroundColor: COLORS.oxblood,
              color: COLORS.cream,
              border: `2px solid ${COLORS.amber}`,
            }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            Back to Start
          </button>

          <p className="mt-10 text-xs uppercase tracking-widest opacity-40">
            My 2026: Becoming a UK Bus Driver
          </p>
        </div>
      </section>
    </div>
  );
}