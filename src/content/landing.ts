import type {
  BenefitCard,
  CollaborationCard,
  FaqItem,
  FeaturedQuote,
  PackageTier,
  PartnerCard,
  Pillar,
  ProblemCard,
  Quote,
  Stat,
  ThinkingCard,
} from "@/types/content";

/**
 * All page copy lives here, in English, per docs/CONTENT-AUDIT-PLAN.md.
 * Style rules: no em-dashes anywhere, plain hyphens for ranges, English
 * number formatting (1,000+).
 */

export const hero = {
  eyebrow: "Fammi x The SWL | Culture and Wellbeing Development Program",
  headline: "Your team is performing. But at what cost?",
  phrase: "But at what cost?",
  subheadline:
    "In high-pressure environments like energy, operations, and infrastructure, stress is not the exception. It is the norm. The question is whether it is being managed, or slowly eroding your team's resilience, communication, and performance.",
  primaryCta: "Schedule a Discussion",
  secondaryCta: "See Program Flow",
  alt: "A confident Indonesian female engineer standing in a modern energy company office, holding a smartphone.",
} as const;

export const problemIntro = {
  eyebrow: "The Problem",
  headline:
    "Unmanaged work pressure does not just affect individuals. It compounds across teams.",
  phrase: "compounds across teams",
  note: "Rather than citing generalized statistics, this program starts by establishing your organization's own baseline, so the data reflects your team's actual condition, not a population average.",
} as const;

export const problems: ProblemCard[] = [
  {
    id: "performance",
    icon: "gauge",
    title: "Performance Degradation",
    body: "Chronic stress reduces cognitive capacity, decision-making quality, and sustained focus, quietly undermining operational output.",
  },
  {
    id: "attrition",
    icon: "attrition",
    // Per decision F.3, the proposal's "1.5-2x annual salary" figure is left
    // out: it is an external industry statistic with no source on hand.
    title: "Talent Attrition",
    body: "Burnout is the leading reason high performers leave, and replacing them costs far more than retaining them.",
  },
  {
    id: "culture",
    icon: "culture",
    title: "Cultural Erosion",
    body: "When pressure goes unaddressed, blame cultures form. Psychological safety declines. Communication breaks down.",
  },
  {
    id: "invisible",
    icon: "warning",
    title: "Invisible Until Critical",
    body: "Most organizations only intervene after symptoms surface: turnover, conflict, or performance drops. A data-based approach changes that.",
  },
];

export const trust = {
  headline:
    "Trusted by 95+ institutions and organizations across 21+ cities in Indonesia.",
  phrase: "95+ institutions and organizations",
  subcopy:
    "Fammi supports schools, companies, daycare centers, and NGOs, from Bandung, Jakarta, Surabaya, and Makassar to Jayapura, helping their people care for their mental health.",
  sliderHeading: "Awards and collaborations",
} as const;

/**
 * Curated from Fammi's full awards/collaboration deck for a corporate energy-
 * sector audience. Programs aimed at early-childhood/parenting audiences were
 * left out as off-message for this reader.
 *
 * TRANSCRIBED FROM SCREENSHOTS, NOT SOURCE TEXT. Double check every number
 * and name below against the original deck before this page goes out.
 */
export const collaborations: CollaborationCard[] = [
  {
    id: "penghargaan",
    tag: "2020 - 2024",
    title: "National awards and recognition",
    awards: [
      { year: "2020", name: "Startup Telkom Indigo Incubator" },
      { year: "2021", name: "Startup BCA Synrgy Accelerator" },
      { year: "2022", name: "Startup Tinc Telkomsel Accelerator" },
      { year: "2023", name: "Women Founder Asia, Tiger Hall by AWS" },
      {
        year: "2023",
        name: "WINNER USAID National Startup Impact Competition",
      },
      { year: "2024", name: "12 Best MVPs, She Hacks Indosat" },
    ],
  },
  {
    id: "telkomsel",
    tag: "Since 2021 · 4 years of collaboration",
    title: "Internet BAIK: Telkomsel's flagship CSR program",
    body: "Designing the curriculum, modules, and technology behind a national digital literacy campaign for children, parents, and teachers across Indonesia.",
    stats: [
      { value: "290+", label: "cities and regencies" },
      { value: "1,000+", label: "schools" },
    ],
  },
  {
    id: "kemendikbud",
    tag: "Ministry of Education and Culture · Since 2023",
    title: "Guru TERAMPIL Program",
    // Per decision F.2: a factual description, not a translated quote from a
    // named ministry official.
    body: "Launched in 2023 with the Ministry of Education's Early Childhood Directorate, creating measurable impact for 2,000+ preschool units across 200+ cities in Indonesia.",
    stats: [
      { value: "2,000+", label: "preschool units" },
      { value: "200+", label: "cities" },
    ],
  },
  {
    id: "keluarga-digital",
    tag: "With Telkomsel Orbit",
    title: "Keluarga Digital: a hybrid family education program",
    body: "Continuous learning, parenting seminars, online training, and expert consultations designed to help families build closer bonds and stronger mental health awareness.",
    stats: [
      { value: "379", label: "schools" },
      { value: "10", label: "city roadshow" },
    ],
  },
  {
    id: "internet-ceria",
    tag: "With West Sumatra Province",
    title: "Internet Ceria: protecting children online",
    body: "A public education initiative with West Sumatra's Women's Empowerment, Child Protection, and Family Planning Agency (DP3AP2KB), helping protect children from the negative impact of the internet and online crime.",
  },
  {
    id: "proteksi",
    tag: "With the Bandung City Education Office",
    title: "Sekolah PROTEKSI: proven assessment and intervention",
    body: "A psychological assessment and intervention system for detecting behavioral and mental health issues, recognized by the Ministry of Education and the private sector at the national level.",
    stats: [
      {
        value: "85%",
        label: "of teachers better able to support students in managing emotions",
      },
      {
        value: "90%",
        label: "of parents with a clearer picture of their child's mental health",
      },
    ],
  },
];

export const partnershipIntro = {
  eyebrow: "Our Partnership",
  headline: "Two organizations. One integrated program.",
  phrase: "One integrated program",
  closing:
    "Together, we bring the depth of psychology science and the breadth of organizational culture practice in one coherent program.",
} as const;

export const partners: PartnerCard[] = [
  {
    id: "fammi",
    name: "Fammi.ly",
    body: "Indonesia's education and mental health technology platform, combining psychology expertise, mental health practitioners, assessment science, and digital infrastructure in one ecosystem.",
    // The proposal's "from education to energy, healthcare to finance" sector
    // claim is left out per decision F.6: unverified by the user.
    points: [
      "95+ institutions served",
      "21+ cities across Indonesia",
      "Fammi Intelligence Report dashboard",
    ],
    siteLabel: "fammi.ly",
    siteHref: "https://fammi.ly/",
    logoSlot: "logo-fammi",
    logoAlt: "Fammi.ly, educational and wellbeing partner",
  },
  {
    id: "swl",
    name: "The SWL.org",
    tagline: "Stars Who Launch",
    body: "A culture development and leadership consultancy specializing in organizational transformation, team resilience, and sustainable performance in high-pressure environments.",
    points: [
      "Organizational transformation",
      "Team resilience building",
      "Leadership under pressure",
    ],
    siteLabel: "theswl.org",
    siteHref: "https://theswl.org",
    logoSlot: "logo-swl",
    logoAlt: "The SWL.org",
  },
];

export const pillarsIntro = {
  headline:
    "Every technical decision you make runs on data. Your team's wellbeing deserves the same.",
  phrase: "Your team's wellbeing",
  intro: "One integrated program, not a one-off training.",
} as const;

export const pillars: Pillar[] = [
  {
    id: "asesmen",
    tab: "Measured Assessment",
    title: "Measured Assessment",
    body: "Before the event, every participant completes a work culture and wellbeing screening lasting around 30 minutes. The result is a 0-100 score comparable over time, built on the Psychological Wellbeing Scale, the Competing Values Framework, and the Job Demands-Resources model.",
    slot: "IMG-PILAR-1",
    alt: "A professional completing a short questionnaire on a smartphone at a tidy desk.",
    detail: {
      checklist: {
        title: "The pre-survey maps",
        items: [
          "Primary sources of work pressure",
          "Workload and target demands",
          "Time pressure and urgency",
          "Shifting priorities and instructions",
          "Communication quality with leadership",
          "Peer support and team dynamics",
          "Focus and energy management",
          "Work-life balance",
          "Current coping strategies",
          "Participant needs from the workshop",
        ],
      },
      groups: [
        {
          title: "Psychological Wellbeing",
          subtitle: "Based on Ryff's Psychological Well-Being Scale, 6 dimensions",
          layout: "pills",
          items: [
            "Self-Acceptance",
            "Personal Growth",
            "Positive Relations",
            "Environmental Mastery",
            "Purpose in Life",
            "Autonomy",
          ],
        },
        {
          title: "Work Culture and Happiness",
          subtitle:
            "37 items across two modules, rated against your team's own culture and wellbeing",
          items: [
            "Work culture, mapped through the Competing Values Framework across four culture types: Clan, Adhocracy, Market, and Hierarchy",
            "Every culture item is rated twice: how work feels today, and how the team hopes it could feel",
            "Workplace wellbeing, mapped through the Job Demands-Resources model across five areas: leadership, social support, personal development, role fit, and work-life balance",
            "Seven open-ended questions add each participant's own words alongside the scored items",
          ],
        },
      ],
      note: "This assessment is non-diagnostic. It is a mapping tool, not a clinical evaluation.",
    },
  },
  {
    id: "laporan",
    tab: "Two Reports",
    title: "Two Reports, One Privacy Principle",
    body: "Every participant receives a private personal report that is never forwarded to leadership. Leadership receives the Fammi Intelligence Report: aggregate patterns without a single individual name, unless consent is given.",
    slot: "IMG-PILAR-2",
    alt: "Two scenes side by side: an individual reading a personal report on a phone, and a leader viewing an aggregate dashboard on a laptop.",
    detail: {
      groups: [
        {
          title: "Individual Report",
          subtitle: "Private, participant only",
          items: [
            "Personal wellbeing profile",
            "Areas of strength",
            "Areas of attention",
            "Dominant sources of work pressure",
            "Self-management recommendations",
          ],
          badge: "Fully Private",
          note: "This report is never shared with management.",
        },
        {
          title: "Aggregate Report",
          subtitle: "For HR and leadership",
          items: [
            "Overall team wellbeing picture",
            "Work pressure pattern analysis",
            "Culture dimensions needing attention",
            "Unit comparison where applicable",
            "Workshop and follow-up recommendations",
            "Monitoring and evaluation results",
          ],
          badge: "Anonymized and Role-Based",
        },
      ],
    },
  },
  {
    id: "workshop",
    tab: "Applied Workshop",
    title: "Applied Workshop",
    body: "Assessment results do not stop at a slide deck. Two workshop sessions turn them into pressure management practice and follow-up commitments for every team.",
    slot: "IMG-PILAR-3",
    alt: "An indoor workshop with office and technical employees in an active discussion with a facilitator.",
    detail: {
      heading:
        "Managing Work Pressure: Building Personal Resilience and a Healthier Team Culture",
      modules: [
        {
          title: "Understanding Work Pressure",
          body: "The difference between pressure, stress, distress, and eustress. Why the same pressure affects people differently. The Job Demands-Resources framework.",
        },
        {
          title: "Recognizing Your Personal Response",
          body: "Identifying stress signals in the body, mind, emotions, and behavior. Recognizing your energy sources and drains.",
        },
        {
          title: "Practical Pressure Management",
          body: "Focus management and prioritization. Emotional regulation. Assertive communication under load. Managing expectations and boundaries. Turning pressure into an action plan.",
        },
        {
          title: "Managing Pressure as a Team",
          body: "Reading team pressure dynamics. Building psychological safety. Open communication without blame. Role clarity and expectations. Leadership support under pressure.",
        },
        {
          title: "Team Action Plan",
          body: "Each group defines 2-3 behavioral commitments, observable indicators, an owner, and an evaluation date.",
        },
      ],
      chips: {
        label: "Methods",
        items: [
          "Case Studies",
          "Group Discussions",
          "Communication Simulations",
          "Assessment Reflection",
          "Action Planning",
          "Follow-Up Commitment",
        ],
      },
      note: "Available in person (recommended), hybrid, or fully online.",
    },
  },
  {
    id: "monitoring",
    tab: "Monitoring and Evaluation",
    title: "Monitoring and Evaluation",
    body: "Four to twelve weeks after the event, team commitments are rechecked and scores are measured again. Success is judged by what actually happened.",
    slot: "IMG-PILAR-5",
    alt: "A small follow-up meeting where a team reviews a progress board and trend chart in a modern office.",
    detail: {
      timeline: [
        {
          label: "Week 0",
          title: "Workshop and action plan finalized",
        },
        {
          label: "Week 2-4",
          title: "Check-in",
          body: "Brief team pulse survey",
        },
        {
          label: "Week 8-12",
          title: "Re-assessment",
          body: "Measured against baseline",
        },
        {
          label: "After",
          title: "Review",
          body: "Progress report and next-step recommendations",
        },
      ],
      checklist: {
        title: "Evaluation indicators",
        items: [
          "Changes in participants' understanding of their stress sources",
          "Ability to apply pressure management techniques",
          "Perceived quality of team support",
          "Communication quality",
          "Action plan follow-through",
          "Areas requiring further intervention",
        ],
      },
      note: "We do not promise outcome numbers before a baseline exists. Change is measured against your team's own starting point, not an industry average.",
    },
  },
];

export const benefitsIntro = {
  headline: "One program, benefits for every team.",
  phrase: "every team",
} as const;

export const benefits: BenefitCard[] = [
  {
    id: "peserta",
    role: "Participants",
    body: "Understand your own sources of energy and pressure through a personal report that no one reads but you.",
    slot: "IMG-KARTU-PESERTA",
    alt: "Portrait of a young geoscientist at a workstation with two monitors showing abstract waveform visuals.",
  },
  {
    id: "leader",
    role: "Team Leaders",
    body: "See your team's load patterns without guessing, and leave with follow-up commitments that have clear owners.",
    slot: "IMG-KARTU-LEADER",
    alt: "Portrait of a female team leader guiding a short discussion in front of a glass wall with diagrams.",
  },
  {
    id: "pimpinan",
    role: "Function Leadership",
    body: "Get a culture and wellbeing map of your unit in one aggregate report: detailed enough for decisions, safe enough for the team to trust.",
    slot: "IMG-KARTU-PIMPINAN",
    alt: "Portrait of a senior executive reading a one-page report by an office window overlooking a port.",
  },
  {
    id: "hr",
    role: "HR and Human Capital",
    body: "Get a program with reportable monitoring indicators: participation, score comparisons, and completed follow-ups.",
    slot: "IMG-KARTU-HR",
    alt: "Portrait of an HR professional presenting a simple progress chart to two colleagues in a bright meeting room.",
  },
];

export const statsIntro = {
  headline: "A track record you can verify.",
  phrase: "you can verify",
} as const;

export const stats: Stat[] = [
  {
    value: 95,
    suffix: "+",
    label:
      "institutions and organizations supported: education, corporate, daycare, and NGO",
  },
  {
    value: 21,
    suffix: "+",
    label: "cities across Indonesia, from Bandung to Jayapura",
  },
  {
    value: 2,
    suffix: "",
    label:
      "reports per measurement: one private for the participant, one aggregate for leadership",
  },
  // Added per decision F.3, sourced from the proposal document.
  {
    value: 90,
    suffix: "%",
    label: "client satisfaction",
  },
];

export const storiesIntro = {
  headline: "What they said after taking the assessment and workshop.",
  phrase: "after taking the assessment",
} as const;

export const featuredQuote: FeaturedQuote = {
  quote:
    "This program is a powerful journey of reflection. It focuses on strengthening our bond with Allah and deepening our faith through His Beautiful Names. For me, the most significant takeaway was the ability to reclaim my strength. It helped me find the hidden resilience I needed to move forward with renewed spirit. My hope is that with this newfound strength, I can provide a more meaningful impact to society. If you are looking to rediscover your purpose and strengthen your spirituality, I highly recommend joining this program",
  name: "Meyda Sefira",
  role: "Actress & Influencer",
  slot: "IMG-TESTI-UTAMA",
  alt: "Photo of Meyda Sefira, actress and influencer.",
};

export const quotes: Quote[] = [
  {
    quote:
      "Amazing (Extraordinary). It could help us recognize our personal, reflective state clearly. There is no coincidence in life, as everything is under Allah's control.",
    name: "Syamril, ST., M.Pd.",
    role: "Director of Athirah School & Rector of Kalla Institute",
  },
  {
    quote:
      "The session left me mind blown SoubhanAllah! The full process was so spirituality uplifting and went very smoothly, from the moment we selected our cards to the discussions with other participants in a safe and caring space, through the deep wisdom we could gather from the Names of Allah. It touched me very deeply and was so relevant to what I was going through, that I felt very grateful for being an attendee at the session. I also really appreciated the post session coaching check up which helped me to meditate upon and develop a better understanding of the Name of Allah that I needed and how to apply it in real life practice. Thank you again for this beautiful session !.",
    name: "Shopia Abou El Karam",
    role: "Transformation Consultant",
  },
  // Per decision F.1: the proposal's anonymized English version replaces the
  // named Indonesian quote.
  {
    quote:
      "The assessment gave me the words to describe what I had been experiencing at work. The report was accurate in ways I did not expect, and the follow-up recommendations were immediately useful. I would rate it 9 out of 10.",
    name: "School Principal, Bandung",
    role: "",
  },
];

export const thinkingIntro = {
  headline: "How we read pressure in technical teams.",
  phrase: "pressure in technical teams",
} as const;

export const thinking: ThinkingCard[] = [
  {
    id: "keseimbangan",
    body: "Pressure is not something to eliminate. It is something to balance. The Job Demands-Resources framework maps whether your team's resources match its demands.",
    slot: "IMG-THINK-1",
    alt: "Illustration of a simple balance scale holding smooth stones on a warm cream background.",
  },
  {
    id: "budaya",
    body: "Work culture is not good or bad. Four culture types are mapped as the team actually experiences them, then compared with the direction they hope for.",
    slot: "IMG-THINK-2",
    alt: "Illustration of a compass on a clean desk in soft studio light.",
  },
  {
    id: "pola",
    body: "Data is read as patterns, not verdicts. Every report closes with one principle: this data is the start of a conversation, not a conclusion.",
    slot: "IMG-THINK-3",
    alt: "Illustration of two paper cups connected by a string on a warm cream background.",
  },
];

export const packagesIntro = {
  eyebrow: "Investment Options",
  headline: "Choose the scope that fits your organization.",
  phrase: "fits your organization",
  subcopy:
    "All packages are customizable. Investment is discussed after a needs-mapping session.",
} as const;

export const packages: PackageTier[] = [
  {
    id: "essential",
    label: "Package 1",
    name: "Essential Assessment",
    items: [
      "Pre-survey",
      "Psychological wellbeing assessment",
      "Work culture assessment",
      "Individual reports per participant",
      "Aggregate report for leadership",
      "Executive debrief session",
    ],
    bestFor: "Organizations starting with a needs mapping",
  },
  {
    id: "workshop",
    label: "Package 2",
    name: "Assessment + Workshop",
    inherits: "Everything in Package 1, plus:",
    items: [
      "Customized stress management workshop",
      "Managing work pressure workshop",
      "Aggregate results discussion",
      "Team action plan facilitation",
    ],
    bestFor: "Organizations ready for full intervention",
    featured: true,
    badge: "Most Recommended",
  },
  {
    id: "full",
    label: "Package 3",
    name: "Full Development Cycle",
    inherits: "Everything in Package 2, plus:",
    items: [
      "4-12 week monitoring program",
      "Pulse surveys",
      "Re-assessment and comparison",
      "HR and leadership review session",
      "Evaluation report",
      "Recommendations for further intervention",
    ],
    bestFor: "Organizations committed to sustainable culture change",
  },
];

export const faqIntro = {
  headline: "Frequently asked questions",
} as const;

export const faqs: FaqItem[] = [
  {
    question: "Who can see my assessment results?",
    answer:
      "Only you open your personal report. Leadership receives aggregate patterns without names. This principle is standard across every Fammi program, and all data handling complies with Indonesia's Personal Data Protection Law (UU PDP).",
  },
  {
    question: "How much time does our team need?",
    answer:
      "The screening takes around 30 minutes per person, the main event runs 1 or 2 days depending on the chosen format, and each monitoring check-in takes about 5 minutes.",
  },
  {
    question: "How is this different from a standard stress management training?",
    answer:
      "The material is built from your own team's data, not generic modules, and monitoring checks what actually happened after the event.",
  },
  {
    question: "Can the program run online?",
    answer:
      "Yes. An honest note from us: in-person bonding is stronger, so the recommended combination is an offline main event with online monitoring reinforcement.",
  },
  {
    question: "What is Fammi's experience in workplace settings?",
    answer:
      "Fammi's employee mental health assessment has supported 95+ institutions and organizations, spanning education, corporate, daycare, and NGO sectors across 21+ cities in Indonesia. This program applies the same system, with instruments that are continuously refined, and their status is shared openly at the start of every engagement.",
  },
  {
    question: "How is the investment structured?",
    answer:
      "It depends on participant count, duration, and format. The investment is not a flat training fee: it covers instrument design, data processing, psychological analysis, individual and aggregate reporting, workshop facilitation, action planning, monitoring, and digital infrastructure. The amount is agreed after a needs-mapping discussion, so you pay for the package that actually fits.",
  },
];

// Per decision F.4: the proposal's closing replaces the original culture line.
export const closing = {
  headline:
    "Work pressure cannot always be eliminated. But it can be understood, managed, and balanced with the right resources.",
  phrase: "But it can be understood, managed, and balanced with the right resources.",
  subcopy:
    "Through assessment, applied workshop, and monitoring, Fammi x The SWL helps your organization build a team that is more resilient, more communicative, and able to sustain performance over time.",
  cta: "Schedule a 30-Minute Discussion",
} as const;

export const footer = {
  privacy:
    "All participant data is handled with layered privacy: individual reports stay private, leadership reports are anonymized and aggregated. UU PDP compliant.",
  copyright: "© 2026 PT Fammi Edutech Indonesia · In partnership with The SWL",
} as const;
