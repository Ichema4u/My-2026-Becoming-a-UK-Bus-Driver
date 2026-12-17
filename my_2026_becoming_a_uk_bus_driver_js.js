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
    icon: `
      <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="12" y1="12" x2="12" y2="18" />
        <line x1="9" y1="15" x2="15" y2="15" />
      </svg>
    `,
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
    icon: `
      <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M9 16l2 2 4-4" />
      </svg>
    `,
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
    icon: `
      <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        <path d="M9.5 8l1.7 1.7L14.5 6.3" />
      </svg>
    `,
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
    icon: `
      <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 14.5V21" />
        <path d="M9.8 10.8L4.5 8.5" />
        <path d="M14.2 10.8l5.3-2.3" />
      </svg>
    `,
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
    icon: `
      <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2L4 7v6c0 5.5 3.4 10.3 8 11 4.6-.7 8-5.5 8-11V7l-8-5z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    `,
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
    icon: `
      <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <circle cx="8" cy="12" r="2" />
        <path d="M14 10h4" />
        <path d="M14 14h4" />
      </svg>
    `,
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
    icon: `
      <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <path d="M4 11h16" />
        <circle cx="8" cy="14" r="1" fill="currentColor" />
        <circle cx="16" cy="14" r="1" fill="currentColor" />
        <path d="M7 17v3" />
        <path d="M17 17v3" />
        <path d="M6 7h12" />
      </svg>
    `,
  },
];

// DOM Elements
const topHeader = document.getElementById('topHeader');
const statusPill = document.getElementById('statusPill');
const toggleViewBtn = document.getElementById('toggleViewBtn');
const openFullJourneyBtn = document.getElementById('openFullJourneyBtn');
const snapshotView = document.getElementById('snapshotView');
const snapshotGrid = document.getElementById('snapshotGrid');
const scrollView = document.getElementById('scrollView');
const milestonesContainer = document.getElementById('milestonesContainer');
const brandBtn = document.getElementById('brandBtn');
const startJourneyBtn = document.getElementById('startJourneyBtn');
const backToStartBtn = document.getElementById('backToStartBtn');

let viewMode = 'scroll'; // 'scroll' | 'snapshot'

// Render Snapshot View Grid
function renderSnapshotGrid() {
  snapshotGrid.innerHTML = MILESTONES.map((m) => `
    <div class="rounded-xl p-5 border bg-white shadow-sm flex flex-col justify-between" style="border-color: rgba(15, 92, 102, 0.18);">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2.5 py-1 rounded font-display font-bold text-xs uppercase tracking-wider" style="background-color: var(--teal); color: var(--cream);">
            ${m.code} &bull; ${m.month}
          </span>
          <span class="font-display font-bold text-lg" style="color: var(--oxblood);">
            ${m.metricValue} <span class="text-xs uppercase" style="color: var(--teal);">${m.metricLabel}</span>
          </span>
        </div>
        <h3 class="font-display font-bold text-lg sm:text-xl mb-2" style="color: var(--charcoal);">
          ${m.title}
        </h3>
        <p class="text-sm leading-relaxed mb-4" style="color: #3E464C;">
          ${m.description}
        </p>
      </div>
      <div class="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-md font-display font-bold text-xs" style="background-color: var(--oxblood); color: var(--cream);">
        <span style="color: var(--amber);">&#9679;</span> ${m.badge}
      </div>
    </div>
  `).join('');
}

// Render Full-Screen Milestone Sections
function renderMilestones() {
  milestonesContainer.innerHTML = MILESTONES.map((m, idx) => {
    const nextLabel = m.stop < 7 ? `Next: ${MILESTONES[idx + 1].month}` : 'End of Route';
    const nextBtnText = m.stop < 7 ? `Continue to Stop ${m.stop + 1}` : 'Finish Journey';
    const stripeColor = m.stop % 2 === 1 ? 'var(--oxblood)' : 'var(--teal)';
    const stopBg = m.stop === 7 ? 'var(--oxblood)' : 'var(--teal)';

    return `
      <section
        id="section-${m.stop}"
        data-index="${m.stop}"
        class="relative min-h-screen w-full flex flex-col justify-center px-4 sm:px-8 py-24 border-b"
        style="background-color: var(--cream); border-color: rgba(15, 92, 102, 0.12);"
      >
        <div class="hidden lg:flex flex-col items-center absolute left-8 top-0 bottom-0 w-10 pointer-events-none">
          <div class="w-1 flex-1" style="background-color: rgba(15, 92, 102, 0.2);"></div>
          <div
            class="w-10 h-10 rounded-full border-4 flex items-center justify-center font-display font-bold text-sm shadow-sm"
            style="background-color: ${stopBg}; border-color: var(--amber); color: var(--cream);"
          >
            ${m.stop}
          </div>
          <div class="w-1 flex-1" style="background-color: rgba(15, 92, 102, 0.2);"></div>
        </div>

        <div class="reveal-card w-full max-w-4xl mx-auto">
          <div class="flex flex-wrap items-center gap-3 mb-6">
            <span
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md font-display font-bold text-xs sm:text-sm uppercase tracking-widest"
              style="background-color: var(--teal); color: var(--cream);"
            >
              <span class="w-2 h-2 rounded-full" style="background-color: var(--amber);"></span>
              ${m.code}
            </span>

            <span
              class="font-display font-bold text-sm sm:text-base uppercase tracking-wider px-3 py-1 rounded-md border"
              style="color: var(--oxblood); border-color: rgba(107, 29, 42, 0.25); background-color: rgba(107, 29, 42, 0.06);"
            >
              ${m.month}
            </span>
          </div>

          <div
            class="rounded-2xl p-6 sm:p-10 md:p-12 shadow-sm border relative overflow-hidden"
            style="background-color: #FFFFFF; border-color: rgba(15, 92, 102, 0.14);"
          >
            <div class="absolute top-0 left-0 right-0 h-1.5" style="background-color: ${stripeColor};"></div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div class="md:col-span-8">
                <div class="flex items-center gap-3 mb-4">
                  <span
                    class="inline-flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
                    style="background-color: rgba(15, 92, 102, 0.1); color: var(--teal);"
                  >
                    ${m.icon}
                  </span>
                  <span class="text-xs sm:text-sm font-bold uppercase tracking-widest" style="color: var(--amber);">
                    Milestone 0${m.stop}
                  </span>
                </div>

                <h2 class="font-display font-bold text-2xl sm:text-3xl md:text-4xl leading-tight mb-5" style="color: var(--charcoal);">
                  ${m.title}
                </h2>

                <p class="text-base sm:text-lg md:text-xl leading-relaxed mb-7" style="color: #3E464C;">
                  ${m.description}
                </p>

                <div
                  class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg font-display font-bold text-sm sm:text-base shadow-sm"
                  style="background-color: var(--oxblood); color: var(--cream);"
                >
                  <svg class="w-4 h-4 shrink-0" style="color: var(--amber);" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span>${m.badge}</span>
                </div>
              </div>

              <div class="md:col-span-4 flex md:justify-end">
                <div
                  class="w-full md:w-44 rounded-xl p-5 sm:p-6 flex md:flex-col items-center justify-between md:justify-center text-center border-2"
                  style="background-color: var(--cream); border-color: var(--amber);"
                >
                  <span
                    class="font-display font-bold tracking-tight leading-none"
                    style="font-size: clamp(2.5rem, 6vw, 3.75rem); color: var(--oxblood);"
                  >
                    ${m.metricValue}
                  </span>
                  <span
                    class="font-display font-bold text-xs sm:text-sm uppercase tracking-wider md:mt-2"
                    style="color: var(--teal);"
                  >
                    ${m.metricLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-8 flex items-center justify-between">
            <span class="text-xs sm:text-sm font-medium opacity-70">${nextLabel}</span>
            <button
              onclick="scrollToSection(${m.stop + 1})"
              class="inline-flex items-center gap-2 text-sm font-display font-bold transition-colors hover:opacity-80 focus:outline-none"
              style="color: var(--teal);"
            >
              ${nextBtnText}
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M12 5v14M19 12l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    `;
  }).join('');
}

// Smooth scroll helper
function scrollToSection(index) {
  if (viewMode === 'snapshot') {
    setViewMode('scroll');
  }
  const el = document.getElementById(`section-${index}`);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Update top header colors & pill text
function updateHeader(activeIndex) {
  topHeader.classList.remove('theme-hero', 'theme-stop', 'theme-closing');
  if (activeIndex === 0) {
    topHeader.classList.add('theme-hero');
    statusPill.textContent = 'Departure';
    statusPill.style.backgroundColor = 'rgba(212, 160, 55, 0.2)';
    statusPill.style.color = 'var(--amber)';
  } else if (activeIndex === 8) {
    topHeader.classList.add('theme-closing');
    statusPill.textContent = 'Journey Complete';
    statusPill.style.backgroundColor = 'rgba(212, 160, 55, 0.2)';
    statusPill.style.color = 'var(--amber)';
  } else {
    topHeader.classList.add('theme-stop');
    statusPill.textContent = `Stop ${activeIndex} of 7`;
    statusPill.style.backgroundColor = 'var(--teal)';
    statusPill.style.color = 'var(--cream)';
  }
}

// Switch between Scroll View and Snapshot View
function setViewMode(mode) {
  viewMode = mode;
  if (mode === 'snapshot') {
    scrollView.classList.add('hidden');
    snapshotView.classList.remove('hidden');
    toggleViewBtn.textContent = 'Scroll View';
    toggleViewBtn.style.backgroundColor = 'var(--amber)';
    toggleViewBtn.style.color = 'var(--charcoal)';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    snapshotView.classList.add('hidden');
    scrollView.classList.remove('hidden');
    toggleViewBtn.textContent = 'Snapshot View';
    toggleViewBtn.style.backgroundColor = 'var(--oxblood)';
    toggleViewBtn.style.color = 'var(--cream)';
  }
}

// Event Listeners
toggleViewBtn.addEventListener('click', () => {
  setViewMode(viewMode === 'scroll' ? 'snapshot' : 'scroll');
});
openFullJourneyBtn.addEventListener('click', () => setViewMode('scroll'));
brandBtn.addEventListener('click', () => scrollToSection(0));
startJourneyBtn.addEventListener('click', () => scrollToSection(1));
backToStartBtn.addEventListener('click', () => scrollToSection(0));

// Initialize Page & IntersectionObserver
renderSnapshotGrid();
renderMilestones();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = Number(entry.target.getAttribute('data-index'));
        updateHeader(idx);
        const card = entry.target.querySelector('.reveal-card');
        if (card) {
          card.classList.add('is-visible');
        }
      }
    });
  },
  {
    rootMargin: '-25% 0px -25% 0px',
    threshold: 0.25,
  }
);

document.querySelectorAll('section[data-index]').forEach((section) => {
  observer.observe(section);
});