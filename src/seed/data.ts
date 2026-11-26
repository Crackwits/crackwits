/**
 * Content that used to be hardcoded inside the page components. The seed script
 * imports it into Payload once; after that the CMS is the source of truth.
 * (Case studies and legal text are imported from `src/content`.)
 */

export const SITE = {
  siteName: "Crackwits",
  defaultTitle: "Crackwits — Built to Challenge Convention",
  defaultDescription: "Crackwits builds work, words and wonders that elevate brands.",
  contactEmail: "hello@crackwits.com",
  locations: "Kuwait City - Dubai - Beirut",
  foundedYear: 2020,
  legalName: "CRACKWITS™",
  socials: [
    { label: "Facebook", url: "#facebook", icon: "/menu-social/IconWrapper.png" },
    { label: "Instagram", url: "#instagram", icon: "/menu-social/IconWrapper-1.png" },
    { label: "X", url: "#x", icon: "/menu-social/IconWrapper-2.png" },
    { label: "Behance", url: "#behance", icon: "/menu-social/IconWrapper-3.png" },
    { label: "LinkedIn", url: "#linkedin", icon: "/menu-social/IconWrapper-4.png" },
    { label: "Dribbble", url: "#dribbble", icon: "/menu-social/IconWrapper-5.png" },
  ],
  notFound: { headingLines: ["This page took", "a different direction."], links: ["Home", "Work", "Contact"] },
};

export const HEADER = {
  ctaLabel: "Work with us",
  ctaHref: "/briefus",
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/briefus" },
  ],
};

export const FOOTER = {
  ctaLine1: "Your next success story starts here.",
  ctaLine2: "Let’s make it real!",
  tagline: "Works. Words. Wonders.",
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Cookies", href: "/cookies" },
  ],
  menuLegalLinks: [
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Cookies Policy", href: "/cookies" },
    { label: "Terms", href: "/terms-and-conditions" },
  ],
};

export const HOME = {
  loaderGreetings: ["Hello", "مرحباً", "Bonjour", "Hola", "Ciao", "Hallo", "Olá", "你好", "こんにちは", "হ্যালো"],
  heroLinesDesktop: ["Built to challenge", "convention. Designed", "to elevate brands."],
  heroLinesMobile: ["Built to challenge", "convention.", "Designed to", "elevate brands."],
  since: {
    eyebrow: "SINCE 2020",
    title:
      "CRACKWITS is a digital-first creative agency built for brands that demand clarity, strategy, distinction, and momentum.",
    copy: "From identity systems to digital ecosystems, every solution is designed to strengthen presence, sharpen positioning, support sustainable growth, scale and stand apart.",
  },
  selectedWork: {
    eyebrow: "Selected work",
    titleLines: ["Prominent Executions", "of a Cohesive Force"],
    items: [
      {
        slug: "rawbank",
        image: "/selected-work/rawbank.webp",
        hover: "/selected-work/rawbank-hover.webp",
        label: "",
        defaultImageClass: false,
      },
      {
        slug: "mylk-maam",
        image: "/work/milkman.webp",
        hover: "/selected-work/mylk-maam-hover.webp",
        label: "",
        defaultImageClass: false,
      },
      {
        slug: "coya",
        image: "/selected-work/coya-thumbnail.webp",
        hover: "/selected-work/coya.webp",
        label: "",
        defaultImageClass: true,
      },
      {
        slug: "trs-polymers",
        image: "/selected-work/trs-polymers.webp",
        hover: "/selected-work/trs-polymers-hover.webp",
        label: "TRS POLYMERS",
        defaultImageClass: false,
      },
    ],
  },
  services: { eyebrow: "Services", headingLines: ["For Brands That", "Expect More"] },
  partners: { eyebrow: "Partners", heading: "Forwarding Ambitious Brands" },
  testimonials: { eyebrow: "Testimonials", headingLines: ["Words from the People", "We’ve Worked With"] },
};

export const SERVICES = [
  {
    title: "Strategic Foundations",
    description:
      "The concise groundwork for a constructive implementation. With collective findings and selective insights, we fuel brands with data-driven strategies that turn a sharp vision into a solid success.",
    tags: ["360 Communication", "Brand Position", "Marketing Consultancy"],
    video: "/services/hpservices1.mp4",
  },
  {
    title: "Brand Identity & Campaigns",
    description:
      "Expressive. Impressive. Immersive experience. How a brand looks, sounds, and shows up is what shapes its identity, reflects its creativity, and delivers its offerings across digital and physical touch-points.",
    tags: ["Dynamic Branding", "Holistic Campaign", "Creative Direction"],
    video: "/services/hpservices2.mp4",
  },
  {
    title: "Digital Products & Platforms",
    description:
      "This is where functionality meets finesse. Interfaces that guide, engage, inspire and captivate; with user behaviour at the core, we enable hubs that are intuitive, scalable and future-ready.",
    tags: ["UX UI Design", "Web & App Development", "AI Services"],
    video: "/services/hpservices3.mp4",
  },
  {
    title: "Visibility & Performance",
    description:
      "Clicks amidst the clutter. Conversions within the chaos. Driven by the focus on reach, discoverability, and measurable outcomes, to strengthen visibility and improve performance across the digital ecosystem.",
    tags: ["Digital Media", "SEO & SEM", "Social Media"],
    video: "/services/hpservices1.mp4",
  },
  {
    title: "Production & Experiences",
    description:
      "Concise groundwork for a constructive implementation. This service area transforms concepts into tangible brand moments through experiential work designed to engage audiences from screens to spaces, formats, magic and beyond.",
    tags: ["Tactful Content", "Event Journeys", "Brand Activations"],
    video: "/services/hpservices2.mp4",
  },
];

export const INDUSTRIES = [
  ["Retail", "/industries/retail.webp"],
  ["Finance", "/industries/finance.jpg"],
  ["Healthcare", "/industries/healthcare.jpg"],
  ["Technology", "/industries/technology.webp"],
  ["E-commerce", "/industries/ecommerce.jpg"],
  ["Beauty & Wellness", "/industries/beauty-wellness.jpg"],
  ["Manufacturing", "/industries/manufacturing.webp"],
  ["Hospitality", "/industries/hospitality.webp"],
  ["Education", "/industries/education.jpg"],
  ["F&B", "/industries/fnb.webp"],
] as const;

/** [file in /public/partners, name, width, height] */
export const PARTNERS = [
  ["bei", "Bei", 160, 64],
  ["ashas", "Asha’s", 206, 64],
  ["kcamp", "KCamp", 208, 57],
  ["ventri", "Ventri Group", 178, 46],
  ["homey-ways", "Homey Ways", 185, 50],
  ["twig", "Twig", 176, 46],
  ["illicocash", "illicocash", 258, 54],
  ["rawbank", "Rawbank", 264, 64],
  ["mylk-maam", "Mylk Ma’am", 227, 80],
  ["kidzania", "KidZania", 257, 52],
  ["cheesecake-factory", "The Cheesecake Factory", 386, 60],
  ["special-events", "Special Events", 395, 44],
  ["sunrise-waterpark", "Sunrise Waterpark", 240, 56],
  ["buildoser", "Buildöser", 251, 44],
  ["tekzone", "Tekzone", 243, 54],
  ["pf-changs", "P.F. Chang’s", 290, 46],
  ["ovo", "OVO", 194, 54],
  ["cubix", "Cubix", 129, 76],
  ["dean-deluca", "Dean & DeLuca", 279, 48],
  ["altojjar", "Altojjar", 128, 72],
  ["quest", "Quest", 115, 72],
  ["fondation-rawji", "Fondation Rawji", 130, 70],
  ["pointe-anglaise", "Pointe Anglaise", 212, 66],
  ["pizza-express", "Pizza Express", 180, 76],
  ["coya", "COYA", 132, 88],
  ["chanca", "Chanca by COYA", 137, 88],
  ["edo", "EDO", 111, 102],
  ["lillajar", "Lillajar", 179, 56],
  ["trs-polymers", "TRS Polymers", 78, 60],
  ["britam-arabia", "Britam Arabia", 88, 59],
  ["965smile", "965 Smile", 163, 55],
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Working with Crackwits team is always a pleasure. The dedication and time they put to bring forth the best for the brand makes me feel like they truly believe and only want genuinely the best for it. It’s always a humbling and uplifting feeling. They never miss a chance to compliment and uplift what I bring forth.",
    name: "Dalal Beidoun",
    role: "Founder at MYLK MA'AM",
  },
  {
    quote:
      "We partnered with CRACKWITS to devise our online brand from our 60 year heritage company. They implemented their strategic approach onto the branding, website and mobile app. The team handled the work with creativity, flexibility and effectiveness. They provided ongoing support all around. We are delighted with the finesse of the final outcome.",
    name: "Jamil Z. Beidoun",
    role: "CEO at BEI",
  },
  {
    quote:
      "Crackwits listened to everything we needed and wanted in an all-new website and did a great job with delivering it. Even when we re-branded in the midst of the website creation process, the team did not fail to apply our new look and feel on the platform. We couldn’t be happier!",
    name: "Sarah Alawadhi",
    role: "Marketing Manager at ASHA'S",
  },
  {
    quote:
      "The big idea is so on point that I myself could not have put it this way. Thank you. As for the branding, I’m glad you were able to revamp it in such a minimal approach, where you kept the true identity of the brand, yet infused the trendiness of the modern day. I’m very happy with all the collaterals that were developed as they tap into the brand’s essence in a refreshed appeal.",
    name: "Christian Boustany",
    role: "Founder at EDO",
  },
  {
    quote:
      "Grateful for the creativity deployed by the Crackwits team in working with the Fondation Rawji in crafting branding materials and a website that reflected the Foundation’s mission, vision, and values. We appreciated the team’s adaptability in channeling feedback into their work, delivering a final product that gave us the tools to launch our brand and website with full force.",
    name: "Dahlia Rawji",
    role: "Strategic Advisor at FONDATION RAWJI",
  },
  {
    quote:
      "I recently had the pleasure of working with the team at Crackwits to design my website. From start to finish, the process was smooth and efficient. The team was incredibly knowledgeable and helpful in guiding me through the process. They were able to take my vision and turn it into a reality. The end result was a website that was modern, professional, and exactly what I wanted. I would highly recommend Crackwits to anyone looking for a website design team that is reliable, creative, and efficient.",
    name: "Tamara Qaddoumi",
    role: "Founder at THE TALKING BIRDY",
  },
];

export const ABOUT = {
  titleLines: ["Seamless solutions", "that connect vision", "and emotion."],
  teamImageDesktop: "/about/crackwits-team.webp",
  teamImageMobile: "/about/crackwits-team-mobile.webp",
  teamImageAlt: "The Crackwits team",
  storyEyebrow: "About us",
  storyLines: [
    "Our culture is wired with the belief that the strongest brands",
    "are never shaped by convention. They are shaped by sharp",
    "thinking, strategic clarity, and the courage to push beyond",
    "what is expected.",
  ],
  storySupportLines: [
    "With a mindset rooted in challenging limits",
    "and uncovering smarter ways forward, the agency",
    "creates work that is designed to perform,",
    "scale, and leave a lasting mark.",
  ],
  carousel: [
    "A19_7f3760c418.webp",
    "IMG_8955_21bfb8b22d.webp",
    "A2_ba70041d1f.webp",
    "IMG_8950_587bd9afac.webp",
    "about_image1_6a55bc0419.png",
    "about_image2_4d4c98a5ac.png",
  ],
  statsHeading: "Six years of building brands, launching ideas, and delivering measurable results.",
  stats: [
    { value: 80, suffix: "+", label: "Global Clients" },
    { value: 100, suffix: "+", label: "Projects Launched" },
    { value: 88, suffix: "%", label: "Referral Rate" },
    { value: 14, suffix: "+", label: "Countries" },
  ],
  approach: {
    eyebrow: "Our approach",
    headingLines: ["From Strategy to", "Measurable Impact"],
    cards: [
      {
        titleLines: ["From Strategy", "To Pixel"],
        description:
          "We begin with sharp thinking and a clear understanding of the brand, audience and ambition—turning strategy into distinctive, carefully crafted experiences.",
      },
      {
        titleLines: ["Built to Challenge", "Convention"],
        description:
          "We bring strategy, design, content and technology together to create ideas that move brands forward and perform consistently and meaningfully across every relevant touchpoint.",
      },
      {
        titleLines: ["Designed to Deliver", "Measurable Impact"],
        description:
          "Every execution is built with purpose—from brand expression and digital experiences to campaigns that strengthen relevance, performance and long-term growth.",
      },
    ],
  },
  leadTeam: {
    eyebrow: "Your lead team",
    headingLines: ["Based in Kuwait", "Moving around world"],
    tableColumns: ["Team Member", "Role", "Notable"],
  },
  commitment: {
    eyebrow: "Commitment",
    text: "At CRACKWITS, we are committed to creating meaningful brand experiences that combine strategy, creativity, and technology.",
    desktopLines: [
      "At CRACKWITS, we are committed",
      "to creating meaningful brand",
      "experiences that combine strategy,",
      "creativity, and technology.",
    ],
    mobileLines: [
      "At CRACKWITS, we are",
      "committed to creating",
      "meaningful brand",
      "experiences that combine",
      "strategy,creativity, and",
      "technology.",
    ],
    support:
      "We partner closely with our clients to transform ideas into impactful solutions that connect with audiences, strengthen brands, and deliver lasting value.",
    ctaLabel: "Get in touch",
    ctaHref: "/briefus",
    image: "/about/commitment/A19.webp",
    imageAlt: "The Crackwits team sharing a creative moment around a worktable",
  },
};

export const LEADS = [
  { name: "Amr Chalak", role: "CEO", photo: "/about/lead-team/Amr_profile_6807340cd5.webp" },
  { name: "Carla Gurunian", role: "General Manager", photo: "/about/lead-team/Carla_Profile_copy_88e610975b.webp" },
];

/** [name, role, nickname]. Portraits are matched by first name in /public/about/team. */
export const TEAM = [
  ["Rouwayna Merheb", "Senior Project Manager", "Meticulously Organized"],
  ["Nour Moukarzel", "Senior Project Manager", "Voilà, Delivered"],
  ["Fatima Farhat", "Senior Web Developer", "CodeGPT"],
  ["Johnny Bou Malhab", "Senior Product Designer UI/UX", "Jack of All Trades"],
  ["Bill Bahous", "Operations & Traffic Manager", "Smooth Operator"],
  ["Tatiana Karam", "Art Director", "Aesthetic Visionary"],
  ["Jack El Hajj", "Senior SEO Manager", "Search Sensei"],
  ["Ali Assaad", "Marketing Associate", "Ad-venger"],
  ["Hind Chalak", "Communication Manager", "Conversation Curator"],
  ["Zeina Bou Mjahed", "Junior Manager", "Pressure Proof"],
  ["Joanna Jallad", "Project Manager", "Junior Juggler"],
  ["Ramez Megahed", "Web Developer", "Web Wizard"],
  ["Iqra Moin Uddin", "UI /UX Designer", "Site Sculptor"],
  ["Faisal Nawaz", "Senior Finalizer", "Pixel Perfectionist"],
  ["Romy Salameh", "SM Content Coordinator", "Scroll Stopper"],
  ["Elsy Kheir", "SM Content Coordinator", "Social Mediaholic"],
  ["Jaafar Mohammad", "SEO Executive", "Keyword Keeper"],
  ["Rafka Chamoun", "Administrative Manager", "Multitasking Maven"],
] as const;

export const WORK_PAGE = { titleLines: ["Brands That Inspire", "Their Industries"] };

export const SERVICES_PAGE = {
  titleLines: ["We turn raw ideas into", "products that work, grow", "and deliver value to users."],
  industriesHeading: "Industries We Like to Work In",
};

export const INSIGHTS_PAGE = {
  titleLines: ["Fresh Perspectives", "on Brands, Business", "and Beyond."],
  filters: ["All", "F&B", "Entertainment", "Finance", "Real Estate", "Industrial", "Fashion"],
  cursorLabel: "View",
};

/**
 * The four Insights cards. Each has its own page at /insights/<slug>. `article` names the imported
 * Medium article (src/seed/articles/<slug>.json); Creative Output uses its Pages layout instead.
 */
export const INSIGHTS = [
  {
    slug: "creative-output",
    title: "How the creative team turns strategy into scroll-stopping visuals.",
    category: "Finance",
    image: "/insights/creative-output.jpg",
    excerpt: "Inside CRACKWITS’ process, where strategy finds its creative form, and ideas come alive, on screens.",
    article: null,
  },
  {
    slug: "not-just-another-agency",
    title: "Not just another agency: the story behind CRACKWITS",
    category: "INDUSTRIAL",
    image: "/insights/agency-story.jpg",
    article: "not-just-another-agency",
  },
  {
    slug: "illicocash-voice",
    title: "This isn’t your average fintech story: how ILLICOCASH found its voice.",
    category: "Finance",
    image: "/insights/brand-voice.png",
    article: "illicocash-voice",
  },
  {
    slug: "sunrise-waterpark-launch",
    title: "Making a splash: launching west africa’s largest waterpark.",
    category: "Entertainment",
    image: "/insights/waterpark-launch.webp",
    article: "sunrise-waterpark-launch",
  },
] as const;

export const BRIEF_FORM = {
  title: "LET'S MAKE IT HAPPEN",
  servicesHeading: "What service can we assist you with?",
  serviceOptions: [
    "Market Research",
    "AI Service",
    "Copy Writing",
    "Social Media",
    "Digital Media",
    "SEO & ASO",
    "Production",
    "Development",
    "UI / UX",
    "Branding Strategy",
    "Brand Design",
  ],
  contactHeading: "Who's knocking?*",
  countryCodes: ["+961", "+965", "+971", "+966", "+1", "+44", "+33", "+49", "+91"],
  defaultCountryCode: "+961",
  submitLabel: "Submit",
  sentLabel: "Sent",
  successMessage: "Thanks — we'll be in touch shortly.",
  sendingMessage: "Sending your brief…",
  thankYouTitle: "Thank you.",
  errorTitle: "Something went wrong.",
  sendAnotherLabel: "Send another brief",
};

const A = "/creative-output/";

/** Creative Output article, as page blocks. */
export const CREATIVE_OUTPUT = {
  title: "Creative Output",
  slug: "creative-output",
  hero: {
    titleLines: ["How the Creative Team turns Strategy", "into Scroll-Stopping Visuals."],
    image: `${A}creativeoutputcover.webp`,
    alt: "Creative sketches, RAWBANK identity and Pointe Anglaise concepts",
    captions: [
      "Left: fast-paced design leading to sharp solutions.",
      "Middle: RAWBANK logo - from concept sketches to execution.",
      "Right: POINTE ANGLAISE - sketches brought to life.",
    ],
  },
  intro: "Inside CRACKWITS’ process, where strategy finds its creative form, and ideas come alive, on screens.",
  imagination: {
    headingLines: ["When Strategy Meets", "Imagination"],
    paragraphs: [
      "Almost every idea at CRACKWITS starts with strategic thinking, that’s our blueprint. But somewhere between the brief and the first draft, something far less predictable, yet constructive takes over: creativity. The kind that doesn’t follow a timeline or checklist but flows freely through curiosity, intuition, instinct and appeal.",
      "Our team turns intent into emotion to translate tactility into visuals that make people pause, feel, and connect.",
    ],
    image: `${A}creativeoutputtypography.webp`,
    alt: "Typography and visual references from the creative process",
    captions: [
      "Left: Typography inspiration from a café in Cologne.",
      "Middle: Graphic design work on Tolerance, Sofia.",
      "Right: Crime Festival poster in Cologne.",
    ],
    threeColumns: false,
  },
  behind: {
    headingLines: ["Behind the Scroll-Stopping", "Visuals at CRACKWITS"],
    paragraphs: [
      "Every idea looks different from the inside. While strategy might define the direction, it’s the design process that gives it color, rhythm, and life. To understand how that magic happens day to day, we asked Clement Nasr, our Lead Creative Director, to describe what creativity really looks like behind the scenes at CRACKWITS and here’s the inside perspective:",
    ],
    stories: [
      {
        reverse: false,
        heading: "Inspiration: Where Ideas Begin",
        paragraphs: [
          "“There is no set time for creativity. It happens while you’re moving — strolling through a city, sketching between meetings, noticing reflections on a steamy window, or stumbling upon an unexpected feed on Instagram. Inspiration hides everywhere: in shop windows, in the rhythm of street noise, in torn posters layered with graffiti, or in a typeface on a café menu.",
          "It also arrives in quieter moments: scrolling on your phone, reading articles and blogs, or exploring what companies around the world are creating. And it’s constantly pushed forward by new faces joining the team, the ones obsessed with trends and the latest online hype. Their energy sparks ideas no solo brainstorm ever could.”",
        ],
        image: `${A}creativeoutputimage3.webp`,
        alt: "Visual references gathered from everyday surroundings",
        captions: [
          "Left: Orange & Lemon Festival, Menton.",
          "Middle: Vasarely, Pompidou Museum.",
          "Right: EU graphic designers’ poster, Sofia.",
        ],
        threeColumns: true,
      },
      {
        reverse: true,
        heading: "Chaos: The Beauty In The Mess",
        paragraphs: [
          "“Even destruction has its own design language, made of cracks, folds, scratches, and the marks time leaves behind.",
          "Coffee shops are another source of creative momentum. People come and go in waves, bringing confidence, stories, and occasionally the most bizarre, inspiring outfits. The mix of voices, the sound of the espresso machine, and a playlist shifting from jazz to electro all feed the mind. Overheard conversations, small dramas, chance encounters, they turn into visual cues before you even realize it.”",
        ],
        image: `${A}creativeoutputwall.webp`,
        alt: "Layered textures and street art references",
        captions: ["Left: East Side Gallery, Berlin Wall.", "Right: Chupa Chups street-art ad, Sofia."],
        threeColumns: false,
      },
    ],
  },
  refinement: {
    headingLines: ["Refinement: Where", "Ideas Take Shape"],
    paragraphs: [
      "Then comes the brief. You read, ask, discuss, challenge, draft, and redo it as many times as needed. Understanding the client, their product, and the market they want to reach is essential. Meeting with clients brings clarity, direction, and alignment.",
      "The process is never linear. Sketches, scribbles, sticky notes, even the ideas that seem irrelevant today might spark something tomorrow. The hardest part is choosing the strongest concepts while keeping the rest as seeds for future projects.",
      "Refinement is where everything tightens: sketches become mock-ups, compositions shift, colors evolve, details sharpen. Mistakes are welcomed, they often lead to discoveries you wouldn’t have planned. Jumping between projects even becomes its own creative relief.",
      "Inspiration continues through books, design series, museums, and conversations with coworkers. New designers keep pushing visual boundaries, rewriting rules, and reshaping brand identities. They’re the explorers, the ones learning, challenging, and teaching all at once.",
      "And yes, there is always beauty. Because beauty works. But beauty alone isn’t enough. It must have purpose. It must say something. Beauty captures attention, meaning keeps it.",
      "— Clement Nasr, Lead Creative Director at CRACKWITS",
    ],
    image: `${A}creativeoutputworkingsession.webp`,
    alt: "A creative working session",
    captions: ["Left: Working session at a café.", "Right: Typography inspiration from Simon Garfield’s Just My Type."],
    threeColumns: false,
  },
  purpose: {
    headingLines: ["Beauty with", "Purpose"],
    paragraphs: [
      "What stands out most in those words is the heart of what we do at CRACKWITS: beauty alone isn’t enough. A design can catch your eye, but it’s meaning that makes you stop, think, and remember.",
      "Every color, frame, and headline is built on purpose. Every project starts with strategy but ends with something far more human: emotion.",
    ],
    image: `${A}creativeoutputdesigndetails.webp`,
    alt: "Design details from the Crackwits workspace",
    captions: [
      "Left: Working at Concierge Café, Badaro.",
      "Middle: Graffiti staircase leading to the architects’ office.",
      "Right: Design details within the space.",
    ],
    threeColumns: true,
  },
  closing: {
    headingLines: ["Where Strategy Ends", "and Emotion Begins"],
    text: "For us, strategy and creativity don’t exist in separate rooms. They move together: one shaping the why, the other bringing it to life. And when they meet in perfect balance, that’s when a design stops being content and becomes connection.",
    caption: "Café work session for COYA Music.",
  },
  moreInsights: {
    heading: "More Insights",
    titles: [
      "Not just another agency: the story behind CRACKWITS",
      "This isn’t your average fintech story: how ILLICOCASH found its voice.",
    ],
  },
};
