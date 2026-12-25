import type { Book } from '../types';

export const BOOKS: Book[] = [
  {
    id: 'indian-polity',
    title: 'Indian Polity',
    author: 'M. Laxmikanth · 7th Ed.',
    track: 'upsc',
    trackLabel: 'UPSC · STATE',
    meta: 'Ch. 12 · Offline',
    formatLabel: '4 Chapters',
    coverImage: '/src/assets/images/book_polity_cover_1798163710840.jpg',
    coverAlt: 'Indian Polity editorial cover illustration',
    summary:
      'High-yield constitutional revision notes covering Articles, Amendments, Federalism, and Constitutional Bodies.',
    chapters: [
      {
        id: 'pol-1',
        number: '01',
        title: 'Salient Features of the Constitution',
        readMins: 8,
        keyPoints: [
          'The Indian Constitution is the lengthiest written constitution, originally containing 395 Articles and 8 Schedules.',
          'Combines parliamentary sovereignty (UK) with judicial supremacy (USA) under a federal system with unitary bias.',
          '42nd Amendment (1976) added Socialist, Secular, and Integrity to the Preamble — affirmed as part of the Basic Structure.',
        ],
      },
      {
        id: 'pol-2',
        number: '02',
        title: 'Fundamental Rights (Articles 12–35)',
        readMins: 12,
        keyPoints: [
          'Article 32 (Right to Constitutional Remedies) lets citizens approach the Supreme Court directly through five writs.',
          'Articles 20 and 21 can never be suspended even during a National Emergency under Article 352.',
          'Right to Equality (Arts 14–18), Freedom (19–22), Against Exploitation (23–24), Religion (25–28), Cultural (29–30).',
        ],
      },
      {
        id: 'pol-3',
        number: '03',
        title: 'Finance Commission (Article 280)',
        readMins: 7,
        keyPoints: [
          'Quasi-judicial body constituted every 5 years by the President to recommend tax devolution between Centre and States.',
          'Consists of a Chairman and four other members; recommendations are strictly advisory, not binding.',
          'Distinguishes vertical devolution (pool share) from horizontal devolution (equity, population, forest & ecology criteria).',
        ],
      },
      {
        id: 'pol-4',
        number: '04',
        title: 'Parliament & Money Bills (Articles 109–112)',
        readMins: 10,
        keyPoints: [
          'Money Bill (Art 110) requires the Speaker’s certificate and can only be introduced in Lok Sabha.',
          'Rajya Sabha must return a Money Bill within 14 days; no joint sitting is permitted for Money Bills.',
          'Article 112 mandates laying the Annual Financial Statement (Union Budget) before both Houses each year.',
        ],
      },
    ],
  },
  {
    id: 'ncert-physics-12',
    title: 'NCERT Physics XII',
    author: 'Part I & II · Optics',
    track: 'jee',
    trackLabel: 'JEE · NEET',
    meta: '14 Chapters · PDF',
    formatLabel: '4 Chapters',
    coverImage: '/src/assets/images/book_physics_cover_1798163712101.jpg',
    coverAlt: 'NCERT Class 12 Physics editorial cover illustration',
    summary:
      'Essential formulas, conceptual traps, and NCERT-aligned summaries for JEE Main and NEET Physics.',
    chapters: [
      {
        id: 'phy-1',
        number: '01',
        title: 'Electrostatics & Gauss’s Law',
        readMins: 9,
        keyPoints: [
          'Total electric flux through a closed surface equals Q_enclosed / ε₀, independent of surface shape.',
          'Inside any hollow conductor in electrostatic equilibrium, electric field E = 0 and potential V is constant.',
          'Capacitance of a parallel plate capacitor with dielectric K increases K times: C = Kε₀A / d.',
        ],
      },
      {
        id: 'phy-2',
        number: '02',
        title: 'Ray Optics & Optical Instruments',
        readMins: 11,
        keyPoints: [
          'Lens Maker’s Formula: 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂). Higher surrounding index increases focal length.',
          'Total Internal Reflection requires light travelling from denser to rarer medium with i > i_c (sin i_c = 1/n).',
          'For a thin prism of angle A, minimum deviation δ_m ≈ (n − 1)A.',
        ],
      },
      {
        id: 'phy-3',
        number: '03',
        title: 'Dual Nature & de Broglie Waves',
        readMins: 8,
        keyPoints: [
          'Matter wavelength λ = h / p = h / √(2mK). Quadrupling kinetic energy halves the wavelength.',
          'Einstein’s photoelectric equation: K_max = hν − Φ₀; stopping potential depends on frequency, not intensity.',
          'Threshold frequency ν₀ = Φ₀ / h is purely a property of the emitting metal surface.',
        ],
      },
      {
        id: 'phy-4',
        number: '04',
        title: 'Magnetism & Faraday’s Law',
        readMins: 9,
        keyPoints: [
          'Magnetic flux Φ = B·A cos θ has SI unit Weber (Wb) = 1 Tesla·m².',
          'Induced EMF ε = −N (dΦ/dt); negative sign embodies Lenz’s Law (conservation of energy).',
          'Lorentz force on a moving charge: F = q(E + v × B); magnetic force does zero work.',
        ],
      },
    ],
  },
  {
    id: 'quant-reasoning',
    title: 'Quant & Reasoning',
    author: 'R.S. Aggarwal · Solved',
    track: 'ssc',
    trackLabel: 'SSC · BANKING',
    meta: '42 Topics · Notes',
    formatLabel: '3 Chapters',
    coverImage: '/src/assets/images/book_quant_cover_1798163710567.jpg',
    coverAlt: 'Quantitative Aptitude and Reasoning editorial cover illustration',
    summary:
      'Speed-math identities, percentage shortcuts, and logical reasoning templates for SSC CGL and Banking exams.',
    chapters: [
      {
        id: 'qnt-1',
        number: '01',
        title: 'Percentages & Constant Product Rule',
        readMins: 7,
        keyPoints: [
          'When price rises by r%, keep expenditure fixed by reducing consumption by [r / (100 + r)] × 100%.',
          'Successive percentage change of a% and b%: net change = a + b + (ab / 100)%.',
          'Memorize fraction equivalents: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/12 = 8.33%.',
        ],
      },
      {
        id: 'qnt-2',
        number: '02',
        title: 'Time, Work & Efficiency',
        readMins: 8,
        keyPoints: [
          'Use the LCM method: assign total work = LCM of individual days to avoid fractions.',
          'Combined time for two workers A and B = (A × B) / (A + B).',
          'Wages are always shared in proportion to actual work completed, not just days present.',
        ],
      },
      {
        id: 'qnt-3',
        number: '03',
        title: 'Number Series & Ranking Shortcuts',
        readMins: 6,
        keyPoints: [
          'Check differences first, then second-order differences, then (×k ± c) recurrences.',
          'In a single row: Right position = (Total − Left position) + 1.',
          'Ordinary year starts and ends on the same weekday; leap year shifts the next Jan 1 by +2 days.',
        ],
      },
    ],
  },
  {
    id: 'modern-history',
    title: 'Modern Indian History',
    author: 'Spectrum · Brief Notes',
    track: 'state',
    trackLabel: 'STATE PSC · UPSC',
    meta: '26 Chapters · Notes',
    formatLabel: '3 Chapters',
    coverImage: '/src/assets/images/book_history_cover_1798163712108.jpg',
    coverAlt: 'Modern Indian History editorial cover illustration',
    summary:
      'Chronological revision notes from 1857 to 1947 tailored for UPSC Prelims, UPPSC, and BPSC.',
    chapters: [
      {
        id: 'his-1',
        number: '01',
        title: 'Revolt of 1857: Regional Centres',
        readMins: 8,
        keyPoints: [
          'Lucknow (Awadh): Begum Hazrat Mahal · Kanpur: Nana Saheb & Tantia Tope · Jhansi: Rani Lakshmibai.',
          'Jagdishpur (Bihar): Kunwar Singh · Delhi: Bahadur Shah II & General Bakht Khan.',
          'Immediate trigger: greased cartridges; deeper causes included Doctrine of Lapse and heavy revenue settlements.',
        ],
      },
      {
        id: 'his-2',
        number: '02',
        title: 'Champaran, Kheda & Ahmedabad (1917–18)',
        readMins: 9,
        keyPoints: [
          'Champaran (1917): First Civil Disobedience against the tinkathia indigo system at Rajkumar Shukla’s invitation.',
          'Ahmedabad Mill Strike (1918): First hunger strike securing a 35% wage hike.',
          'Kheda (1918): First Non-Cooperation demand for revenue remission during crop failure.',
        ],
      },
      {
        id: 'his-3',
        number: '03',
        title: 'Buddhist Councils & Ancient Sites',
        readMins: 7,
        keyPoints: [
          '1st Council: Rajagriha (Ajatashatru, Mahakassapa) · 2nd: Vaishali (Kalashoka).',
          '3rd Council: Pataliputra (Ashoka, Moggaliputta Tissa) · 4th: Kundalvana, Kashmir (Kanishka).',
          'Suttapitaka and Vinayapitaka were compiled at the First Council in Rajagriha.',
        ],
      },
    ],
  },
  {
    id: 'indian-economy',
    title: 'Indian Economy',
    author: 'NCERT XI & Budget Brief',
    track: 'upsc',
    trackLabel: 'UPSC · SSC',
    meta: '12 Chapters · PDF',
    formatLabel: '3 Chapters',
    coverImage: '/src/assets/images/book_economy_cover_1798163712654.jpg',
    coverAlt: 'Indian Economy editorial cover illustration',
    summary:
      'Macroeconomic indicators, RBI monetary policy tools, GST Council, and Union Budget essentials.',
    chapters: [
      {
        id: 'eco-1',
        number: '01',
        title: 'Fiscal Policy & Union Budget',
        readMins: 8,
        keyPoints: [
          'Revenue Deficit = Revenue Expenditure − Revenue Receipts; Fiscal Deficit = Total Expenditure − Non-debt Receipts.',
          'Primary Deficit = Fiscal Deficit − Interest Payments (captures current year borrowing need).',
          'Capital Expenditure builds productive assets and carries a higher GDP multiplier than revenue transfers.',
        ],
      },
      {
        id: 'eco-2',
        number: '02',
        title: 'GST Council & Indirect Taxes',
        readMins: 7,
        keyPoints: [
          'Introduced via the 101st Constitutional Amendment Act (Article 279A) as a cooperative federalism platform.',
          'Chaired by the Union Finance Minister with voting split 1/3 Centre and 2/3 States (3/4 majority needed).',
          'Destination-based consumption tax replacing fragmented central and state indirect levies.',
        ],
      },
      {
        id: 'eco-3',
        number: '03',
        title: 'RBI Monetary Policy Framework',
        readMins: 9,
        keyPoints: [
          'Flexible inflation targeting sets CPI inflation at 4% with a tolerance band of ±2% (2%–6%).',
          'Quantitative tools: Repo Rate, SDF, CRR, SLR, Open Market Operations (OMOs).',
          'Monetary Policy Committee (MPC) has 6 members: 3 from RBI (incl. Governor) and 3 government-nominated.',
        ],
      },
    ],
  },
];
