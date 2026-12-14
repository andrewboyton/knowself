/**
 * Website copy for knowself.co.uk.
 * Source: DRAFT_Self_pitch_v23.pdf (slide numbers in comments) and Self_web_wireframes_v2.
 * Spec: Claude project doc `claude/website-structure-from-pitch-v23.md`.
 *
 * Wording is kept exactly as the deck unless marked EDIT.
 * Anything marked `pending` is hidden on the live site until it has been reviewed
 * (set VITE_SHOW_PENDING=true to preview it with a "Pending review" label).
 */

export type Pending = { pending?: string };

// Slide 1
export const HERO = {
  headline: "We help people learn, share and make healthy decisions.",
  // Slide 5
  sub: "The Self app is a tool for increasing self awareness and enabling healthy decision making.",
};

// Slide 2 – PENDING: statistics are 2016–2019 and need current sources.
export const PROBLEM_STATS_PENDING = "Statistics date from 2016–2019 and need current sources before publishing.";
export const PROBLEM = {
  label: "The Problem",
  footnote: "*Self aware = Conscious knowledge of one’s own character and feelings.",
  cards: [
    { big: "1 in 4", lead: "people suffer from", em: "mental health", tail: "problems at work", source: "- UK market, Mind.org.uk" },
    { big: "27%", lead: "", em: "of students", tail: "report having mental health problems", source: "- Yougov.co.uk, UK survey 2016" },
    {
      big: "1 in 10",
      lead: "will speak out if they see or experience a problem. For the majority, they are alone in",
      em: "silence",
      tail: "",
      // EDIT pending: check spelling of the name (Introduction PDF says "Workforce Foundation").
      source: "- Dr Renne Thompson, Workforce Institute",
    },
    { big: "Only 15%", lead: "of people are self aware*", em: "Yet 95%", tail: "think they are!", source: "- Forbes.com From Insight by psychologist, Tasha Eurich" },
  ],
};

// Slide 3
export const CHALLENGE = {
  leadStart: "The challenge for working professionals is to achieve ",
  leadEm: "balance in personal and work life",
  items: [
    { title: "Bullying, harassment and abuse", stat: "1 in 3 people have been bullied at work" },
    // EDIT: "Desire(need) for a change / to be different" read as a draft note.
    { title: "A need for change", stat: "75% of workers leave because of their boss" },
    // EDIT: "Disorientated" → "Disoriented".
    { title: "Disoriented and isolated", stat: "60% of employees feel lonely at work" },
  ],
  badge: { big: "19%", title: "Long-term sickness absence", body: "in England attributed to mental ill health", source: "- Public Health England" },
  sources: "Research statistics from: 1. YouGov for TUC, 2. Forbes, 3. TotalJobs",
};

// Slide 4
export const SILENCE = {
  title: "Silence, Stigma and Shame",
  paragraphs: [
    {
      // EDIT: "harbours" → "harbour".
      text:
        "#MeToo highlighted levels of historic harm that can sit in silence for decades. Silence prevents understanding and awareness of harm. Silence results from stigma and shame. Such silences cause dark spaces that harbour harm. Not only does stigma and shame associated with speaking out, abuse or mental health result in significant human cost in education and work, there are also knock on impacts for society, the economy and Government.",
    },
    { text: "The scale of the issue is masked within organisations by the fact that the majority of incidents are never reported to an employer." },
    {
      text:
        "Although the problem appears pervasive, the exact scale is currently impossible to define. We hear repeatedly that there is under reporting, based both on research and anecdotal evidence.",
    },
    {
      text:
        "The human and financial cost of mental health is huge; with poor mental health impacting the lives of many individuals and a person’s ability to manage many elements their professional and personal life. Then there is the ultimate human cost of loss of life through suicide."
    },
    {
      text: "Mental health costs UK employers between £33bn and £42bn annually, and the UK economy between £74bn and £99bn."
    },
  ] as ({ text: string } & Pending)[],
};

// Slide 5
export const SOLUTION = {
  label: "The Solution",
  p1: "The Self app is a tool for increasing self awareness and enabling healthy decision making.",
  p2: "By becoming a part of the Self community, you can help impact progressive cultural and social change.",
  strap: "Learn, share and help make a difference.",
};

// Slide 6
export const BENEFITS = {
  title: "Individual user benefits",
  quote: "“Making the right decisions wherever you are”",
  columns: [
    {
      title: "Learn",
      icon: "learn",
      lead: "Knowing self helps people...",
      items: [
        { text: "Perform better" },
        { text: "Gain more promotions" },
        { text: "Lead more effectively" },
        { text: "Learn new skills" },
        { text: "Increase self awareness" },
      ],
    },
    {
      title: "Share",
      icon: "share",
      lead: "Participating in research...",
      items: [
        { text: "Inspires others" },
        { text: "Informs understanding" },
        { text: "Promotes awareness" },
        { text: "Opportunity for new experiences" },
        { text: "Make a difference" },
      ],
    },
    {
      title: "Speak",
      icon: "speak",
      lead: "Speaking out...",
      items: [
        { text: "Reduces stress" },
        { text: "Builds confidence" },
        { text: "Helps relationships" },
        { text: "Reduces probability of negative emotions" },
        { text: "Protects personal resilience" },
      ],
    },
    {
      title: "Connect",
      icon: "connect",
      lead: "Community...",
      items: [
        { text: "A ‘vitamin’ for depression*" },
        { text: "Removes feelings of isolation" },
        { text: "Leads to new solutions" },
        { text: "Learn from others" },
        { text: "Opportunity for new experiences" },
      ],
    },
  ] as { title: string; icon: string; lead: string; items: ({ text: string } & Pending)[] }[],
  citation:
    "*Alan Teo, M.D., M.S. Does Mode of Contact with Different Types of Social Relationships Predict Depression Among Older Adults? Evidence from a Nationally Representative Survey. Journal of the American Geriatrics Society, October 2015",
};

// Slides 7–11
export type PillarId = "self-reflection" | "self-disclosure" | "self-health" | "self-community" | "self-service";
export const PILLARS: { id: PillarId; name: string; icon: string; screen?: string; screenAlt?: string; bullets: string[] }[] = [
  {
    id: "self-reflection",
    name: "Self Reflection",
    icon: "reflection",
    screen: "/screens/self-reflection.jpg",
    screenAlt: "The Experience screen: choose a situation, then tap how you felt, such as happy, sad, angry or scared.",
    bullets: [
      "Capture and build experiences",
      "Quick input using one-touch buttons",
      "Choose to share for research purposes",
      "Option to share with organisations",
    ],
  },
  {
    id: "self-disclosure",
    name: "Self Disclosure",
    icon: "disclosure",
    screen: "/screens/self-disclosure.jpg",
    screenAlt: "The Flag report review screen showing anonymity, who, what, date and location before submitting.",
    bullets: [
      "Reporting incidents",
      "Delivered to organisations by Self for security / user confidence",
      "Optional anonymity",
      "Support and guidance",
    ],
  },
  {
    id: "self-health",
    name: "Self Health",
    icon: "health",
    screen: "/screens/self-health.jpg",
    screenAlt: "The Work Health screen showing a Self Health score of 85 and a month of experiences plotted by time of day.",
    bullets: [
      "Discover insights",
      // EDIT: deck reads "Self health score = AI analyses experiences + events + other data".
      "A Self Health score built from your experiences and events",
      "Ability to link 3rd party devices such as smart watches",
      "Link calendars for enhanced analytics",
    ],
  },
  {
    id: "self-community",
    name: "Self Community",
    icon: "community",
    screen: "/deck/screen-community.jpg",
    screenAlt: "The Community screen with your groups, such as Surgeons - Edinburgh and Bullying and undermining, and groups you may like.",
    // EDIT: removed "Potential 3rd party product" (investor note).
    bullets: ["Support, share and learn", "Compare experiences", "Self ambassadors ensure quality and conduct"],
  },
  {
    id: "self-service",
    name: "Self Service",
    icon: "service",
    screen: "/deck/screen-service.jpg",
    screenAlt: "The Services screen: discover support and care, and legal support, from specialist organisations.",
    bullets: [
      "Create legal and health bundles",
      "Discover relevant support options",
      "Make contact with qualified specialists",
      "Access personal support, assessment and representation",
    ],
  },
];

// Slide 12
export const AUDIENCE = {
  // EDIT: "Broad target market with lasting appeal" is investor language.
  title: "Self is for every stage of life",
  stagesLabel: "Key life stages",
  stages: [
    { title: "In Education", body: "Away from home for the first time. New experiences, feelings, friendships, pressures." },
    { title: "Starting Career", body: "First job and taste of true independence." },
    { title: "Working Professional", body: "Facing increasing pressures to achieve performance expectations and balance in life." },
  ],
  surviving: {
    title: "Surviving",
    body: "Having problems in life or at work. Looking for specific needs - reporting / support",
    quotes: ["“I’m worried about...”", "“Do I fit in..?”", "“I can’t cope...”"],
  },
  thriving: {
    title: "Thriving",
    body: "Interested in general health and how they can make small improvements to everyday life",
    quotes: ["“I want to get the best experience...”", "“I’m looking forward to getting stuck in...”", "“I want to keep learning and improving...”"],
  },
};

// Slide 13 (lists only; targeting is internal)
export const SECTORS = ["Education", "Healthcare", "Consulting", "Banking"];
// EDIT: "LBGT" → "LGBT".
export const COMMUNITIES = ["LGBT", "BME", "Mental Health", "Immigrant & Refugee", "Disaster & Humanitarian"];

// Slide 14
export const MISSION = {
  title: "Mission-Led",
  // EDIT: "affects" → "affect".
  intro: "We are mission led with an aim to solve problems which affect thousands of businesses and millions of people.",
  missions: [
    "Removing harm, and enabling wellbeing in Education",
    "Enabling young professionals to thrive in the workplace",
    "Enabling sustainable organisational wellbeing",
    "Incubating next-gen EDI in work-place-life",
    "Realising value of globalised wellbeing and EDI",
  ],
};

// Slide 16 (public version)
export const DATA = {
  title: "Data security and usage",
  leads: ["Always anonymous - user can choose to share more.", "All data GDPR compliant and ethically used."],
  points: [
    "User chooses to anonymously share an experience or event with their organisation of choice e.g. employers, members organisation, regulator.",
    "User receives monthly newsletter with data insights relevant to them + news and information on how their data is being used for good.",
    "Firewall - provides security, business integrity and removes Conflict of Interest.",
  ],
};

// Slide 17
export const ENSUITE = {
  title: "EnSuite",
  // EDIT: removed the stray comma after "greater".
  intro:
    "Supports businesses and organisations to thrive with transparency and trust; achieving greater diversity, inclusion and performance with lower operational risks. EnSuite creates a vital-base to measure and grow value in organisations and industries by increasing business protection and performance.",
  products: [
    { name: "EnSos + Encol", line: "Enterprise products to enable and measure levels of communication and collaboration in organisations." },
    { name: "EnSure", line: "An insurance insight product" },
    { name: "EnVest", line: "An investor insight product" },
  ] as ({ name: string; line: string } & Pending)[],
};

// Slide 21 – bold lead words stay exact
export const USPS: { lead: string; rest: string }[] = [
  { lead: "Secure Client/Server", rest: " technology options" },
  { lead: "Diversity of use cases", rest: " in life stages, industries, organisations and society" },
  { lead: "Supports individuals", rest: " for health, growth mindset and maximum performance" },
  { lead: "User-centred", rest: " and relational design and function" },
  { lead: "High value and deep-level research", rest: " and resource ecosystem" },
  { lead: "Transformative", rest: ", disruptive and preventative impact" },
  { lead: "Innovative platform", rest: " to support collaborative value creation and realisation" },
];

// Slide 26 – red phrases highlighted exactly as the slide
export const FEEDBACK_PENDING = "Needs written consent from each person quoted (and current job titles).";
export const FEEDBACK: { parts: [string, string, string]; who: string }[] = [
  { parts: ["“Self is ", "a progressive solution", " for progressive individuals and organisations that want to thrive.”"], who: "- Matt Western, MP" },
  { parts: ["“This is a good way for students to build a relationship ", "without the anxiety of speaking face to face.", "”"], who: "- College focus group" },
  { parts: ["“Self is a ", "proactive, protective", " modern day tool that could have SAVED me from 7 Yrs of heartache and hell!!!”"], who: "- Whistleblower, Senior Nurse, Member of Patients First" },
  { parts: ["“There are other companies out there, but I can see that ", "you really understand the problem.", " I would like to follow your progress.”"], who: "- Tom Grimes, Head of Whistleblowing, NHS Improvement" },
  { parts: ["“The GMC and NHS should be encouraging Self to facilitate ", "disclosure & reporting.", "”"], who: "- Senior Consultant Medical Oncologist, London" },
  { parts: ["“From all the technologies we have reviewed, you have demonstrated that ", "you understand the nature and complexity of speaking out", " in organisations.”"], who: "- Russell Parkinson, Head of National Guardian Office, NHSI, NHSE and CQC" },
  { parts: ["“If I had to speak out in an organisation, ", "I would prefer to use your app", " over a support line like ours.”"], who: "- Francesca West, CEO, Protect (previously Public Concern at Work)" },
];

// Slide 22
export const TEAM_PENDING = "Confirm who is still involved and update bios (deck is 2019).";
export const TEAM: { role: string; name: string; title: string; photo?: string; bio: string[] }[] = [
  {
    role: "Founder",
    name: "Andrew Boyton",
    title: "Relational psychology, human factors and innovation",
    photo: "/team-andrew-boyton.jpg",
    bio: [
      "Andrew uses his drive, passion and skill to deliver transformation in complex and challenging environments. His approach is shaped by 25+ years leading global teams in technology and consulting and 10+ years working within wellbeing and mental health.",
      "Delivering success in diverse markets including Barclays, Accenture, HP, NHS and National Grid. Andrew is familiar with contrasting cultures and working practices that cloak systemic harm to organisations and individuals.",
    ],
  },
  {
    role: "Co-Founder",
    name: "Agnieszka Hołda",
    title: "Engineering leadership, human-centred innovation and holistic wellbeing",
    photo: "/team-aga-holda.jpg",
    bio: [
      "Aga brings an analytical and human-centred approach to innovation, shaped by over a decade of leading complex product development across the automotive, aerospace and defence industries, including Aston Martin and McLaren Automotive.",
      "As a qualified Nutrition and Lifestyle Coach, Aga is passionate about the interplay between physical and mental health. She combines her engineering mindset with an interest in nutrition, the gut-brain connection and human behaviour to help people better understand their health and make meaningful, sustainable changes.",
    ],
  },
  {
    role: "Design",
    name: "Chris Emmett",
    title: "Product design and user experience - UX / UI",
    photo: "/team-chris-emmett.jpg",
    bio: [
      "Chris creates compelling product and brand experiences through a user focused design approach that has been cultivated over more than 16+ years working with leading agencies, in-house teams and clients.",
    ],
  },
];

// Wireframe
export const REGISTER = {
  title: "Interested in finding out more?",
  body: "Register below for development updates and be the first to get your hands on the app.",
};

// Slide 27 + wireframe
export const CONTACT = {
  email: "hello@knowself.co.uk",
  media: "media@knowself.co.uk",
  invest: "invest@knowself.co.uk",
  phones: ["+44 (0) 7866 261117", "+44 (0) 7971 785572"],
  place: "Leamington Spa, Warwickshire",
};

// History – facts from Self_pitch_2018, Self_pitch_v21 (2019), Knowself Introduction V4 and the 2019 website wireframes.
export const HISTORY: { year: string; title: string; points: string[] }[] = [
  {
    year: "2018",
    title: "Research and design",
    points: [
      "Research with individuals and focus groups",
      "UX + UI design of the Self app",
      "MVP - wireframe animations",
      "First investment presentation for Know Self Limited",
    ],
  },
  {
    year: "2019",
    title: "A working concept",
    points: [
      "Working concept iPhone app",
      "Influencer support",
      "Feedback from the NHS, the National Guardian's Office, Protect and Parliament",
      "The Knowself ecosystem defined: Self (B2C) and EnSuite (B2B)",
    ],
  },
  {
    year: "2026",
    title: "Self on the web",
    points: [
      "knowself.co.uk relaunched",
      "app.knowself.co.uk opens for early testing: sign-up, your Self home and Manage apps",
    ],
  },
];

// Self_Road_Map.pdf – wording exact.
export const ROADMAP = {
  title: "Innovation roadmap",
  principles: ["Broad depth through maturity", "Digital focus - Applets", "Integrated hardware opportunities", "Sustain growth and market position"],
  phases: [
    {
      when: "Yrs 1-2",
      label: "Focus",
      hub: ["Education", "Workplace"],
      applets: ["Education", "Career", "360", "Voice", "Truth", "CPD", "Training"],
      note: "CPD = Continual Professional Development",
    },
    {
      when: "Yrs 3-4",
      label: "Opportunity",
      hub: ["Relationships", "Family"],
      applets: ["Relationship", "Fitness", "Personality"],
      extras: ["IOT (Internet of Things)", "Wearables"],
    },
    {
      when: "Yrs 5-7",
      label: "Organisations",
      hub: ["Life"],
      applets: ["Footprint", "Environment", "Purpose", "Loss", "Legacy"],
      extras: ["Recruitment - Self aware Candidates"],
      note: "Partner with Government agencies to develop specific applets to monitor and record key cultural or society issues.",
    },
  ],
  // manage-apps_layout_v1
  next: [
    { name: "Flag", line: "Report an incident", status: "In the app" },
    { name: "Whistle", line: "Report something you know", status: "In the app" },
    { name: "Spot", line: "Report a physical problem", status: "In the app" },
    { name: "Return", line: "Back to work after time off", status: "In the app" },
    { name: "Maternity return", line: "Back to work after maternity", status: "Coming soon" },
    { name: "Maternity leave", line: "Planning your time off", status: "Coming soon" },
  ],
};
