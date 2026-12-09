// Everything the page shows. The build renders it into the HTML, so editing
// this file and redeploying is all a content change needs.

import { WEBBY_2026_URL } from "@/lib/recognition";

export type WorkItem = {
  title: string;
  description: string;
  /** Shown beside the title: a year, or a short label such as "Now". */
  when: string;
  /** Base path of the thumbnail; the build serves -640.webp and -1280.webp. */
  image: string;
  /** A YouTube or Vimeo URL opens in the video player... */
  video?: string;
  /** ...anything else opens in a new tab. */
  href?: string;
};

export type Experience = {
  title: string;
  company: string;
  location: string;
  startYear: number;
  endYear: number | null;
  description: string;
  highlights?: string[];
};

export type Photo = { image: string; caption: string };

// The first item is shown large at the top of Work.
export const work: WorkItem[] = [
  {
    title: "Delegation Strategies for People-Leaders",
    description:
      "Course with Carol Parker Walsh Consulting Group, produced at Madecraft. Honoree, Best Thought Leadership, at the 2026 Webby Awards.",
    when: "Webby 2026",
    image: "/media/work/delegation-strategies",
    href: WEBBY_2026_URL,
  },
  {
    title: "C4S Enterprise",
    description:
      "Invest In Connection's web app and Slack app for teams, which I lead and ship with AI coding agents. Find your style, add the people you work with, and get advice for meetings, emails, feedback and conflict.",
    when: "Now",
    image: "/media/work/c4s-enterprise",
    href: "https://enterprise.investinconnection.com",
  },
  {
    title: "Madecraft Educational Content",
    description:
      "115+ courses for LinkedIn Learning, Coursera, Microsoft and Pluralsight, reaching 3.2M+ learners.",
    when: "2024",
    image: "/media/work/madecraft-courses",
    video: "https://vimeo.com/928586383",
  },
  {
    title: "Chicano Batman - KEXP Session",
    description: "Produced and edited Chicano Batman's live session for KEXP.",
    when: "2020",
    image: "/media/work/chicano-batman-kexp",
    video: "https://www.youtube.com/watch?v=adWjEdqzhbc",
  },
  {
    title: "Jim James - Studio Session",
    description:
      "Studio session with My Morning Jacket's Jim James for his solo LP.",
    when: "2019",
    image: "/media/work/jim-james-session",
    video: "https://www.youtube.com/watch?v=wNf6qdr1loA",
  },
  {
    title: "Zocdoc - Introducing Doctors",
    description:
      "Spot introducing Zocdoc's platform to doctors and medical practices.",
    when: "2019",
    image: "/media/work/zocdoc-introducing-doctors",
    video: "https://www.youtube.com/watch?v=FrKMKdRmqwc",
  },
  {
    title: "SeatGeek - Wild Child",
    description: "SeatGeek spot about fans connecting over live music.",
    when: "2019",
    image: "/media/work/seatgeek-wild-child",
    video: "https://www.youtube.com/watch?v=RWOVYCYhWk0",
  },
  {
    title: "Welcome Campers Season 3",
    description:
      "Documentary-style live music series filmed in Austin, Texas, featuring emerging artists.",
    when: "2016",
    image: "/media/work/welcome-campers-s3",
    video: "https://vimeo.com/159641323",
  },
  {
    title: "Brian Wilson - Little Kids Rock Benefit",
    description:
      'Executive produced Brian Wilson performing "Love & Mercy" at a benefit for Little Kids Rock.',
    when: "2015",
    image: "/media/work/brian-wilson-little-kids-rock",
    video: "https://www.youtube.com/watch?v=8JkhcP-fDfE",
  },
];

export const experiences: Experience[] = [
  {
    title: "Founder & Head of Product",
    company: "12 Grand LLC",
    location: "Los Angeles, CA",
    startYear: 2025,
    endYear: null,
    description:
      "Lead product for Invest In Connection, a coaching platform that helps people prepare for the conversations that shape their work, with AI coding agents as the engineering team. Its engine is built on Dr. Steven Lurie's book, Connect for Success. Also develop partnerships that connect music talent with brands, including Shure and L'Acoustics.",
    highlights: [
      "Shipped a web app and Slack app that run on one rules engine, so every piece of advice traces back to the book.",
      "Designed an AI coach that can only use advice the engine returns and shows its source beside every reply, with a 30-situation test set and review by the author before launch.",
      "Built outcome tracking into the product: people say how a conversation went, and those who skipped the advice form the comparison group.",
    ],
  },
  {
    title: "Data Entry Associate, LA Showroom",
    company: "Babylist (via Pyramid Consulting)",
    location: "Los Angeles, CA",
    startYear: 2026,
    endYear: null,
    description:
      "Create and test the QR codes that take shoppers from products in Babylist's LA showroom to the Babylist app: about 10,000 so far, including 600 in one week.",
    highlights: [
      "Added spreadsheet formulas for consistent naming and grouping that cut code creation time by about half.",
      "Gave detailed feedback that shaped a new internal QR-code tool built by Babylist's AI Enablement Architect.",
    ],
  },
  {
    title: "Senior Learning Content & Innovations Producer",
    company: "Madecraft",
    location: "Santa Barbara, CA",
    startYear: 2021,
    endYear: 2025,
    description:
      "Produced 115+ premium video courses reaching 3.2M+ learners across LinkedIn Learning, Coursera, Microsoft, and Pluralsight. Led a cross-functional team to build custom tools that streamlined the video production process.",
    highlights: [
      "Produced Delegation Strategies for People-Leaders (Carol Parker Walsh Consulting Group), a 2026 Webby Award Honoree for Best Thought Leadership.",
    ],
  },
  {
    title: "Digital Media & Experiential Producer",
    company: "Melogold, Inc.",
    location: "United States",
    startYear: 2016,
    endYear: 2021,
    description:
      "Produced live-action, animated marketing, and experiential campaigns for tech clients (SeatGeek, Zocdoc) and music industry partners (Spotify, ATO Records).",
  },
  {
    title: "Contributing Writer & Photojournalist",
    company: "SonicScoop",
    location: "New York City Metropolitan Area",
    startYear: 2013,
    endYear: 2018,
    description:
      "Developed and authored technical content and interviews with industry leaders, including live sound engineers for Peter Gabriel, Paul McCartney, Aerosmith, and Miles Davis. Photographer for major industry events including NAMM conferences.",
  },
  {
    title: "Director of Production & Operations (COO)",
    company: "The Wild Honey Pie",
    location: "Brooklyn, NY",
    startYear: 2013,
    endYear: 2016,
    description:
      "Executive produced over 150 live music sessions and multi-day experiential events. Scaled digital reach to 22M+ YouTube views while integrating strategic brand sponsorships with Heineken, Squarespace, and JanSport.",
  },
  {
    title: "Recording Engineer & Audio Technician",
    company: "Area 51 NYC / Aura Sonic Ltd",
    location: "New York, NY",
    startYear: 2010,
    endYear: 2014,
    description:
      "Assisted recording sessions with Drake, Cyndi Lauper, David Guetta, and LL Cool J at premier NYC studios, and engineered live recordings at venues including Blue Note Jazz Club and Newport Jazz Festival.",
  },
];

// Thumbnails are image + "-640.webp"; the full-size image is image + ".webp".
export const photos: Photo[] = [
  {
    image: "/media/photos/jim-james-session",
    caption: "Jim James (My Morning Jacket), studio session",
  },
  {
    image: "/media/photos/talib-kweli-session",
    caption:
      "Talib Kweli at Area 51 NYC, with Michelle Williams (Destiny's Child)",
  },
  {
    image: "/media/photos/calliope-musicals-live",
    caption: "Calliope Musicals, live at Welcome Campers S4",
  },
  {
    image: "/media/photos/bad-marriage-otm-performance",
    caption: "The Bad Marriage, On The Mountain S3",
  },
  {
    image: "/media/photos/seatgeek-judah-friedlander-commercial",
    caption: "SeatGeek MLS All-Star commercial, with Judah Friedlander",
  },
  {
    image: "/media/photos/welcome-campers-basketball",
    caption: "Welcome Campers S4",
  },
];

// Thumbnails are image + "-320.webp"; the full-size image is image + ".webp".
export const posters: Photo[] = [
  {
    image: "/media/posters/cage-the-elephant-poster",
    caption: "Wild Honey Pie Buzzsession: Cage The Elephant",
  },
  {
    image: "/media/posters/on-the-boat-poster",
    caption: "On The Boat, at Newport Folk",
  },
  {
    image: "/media/posters/beehive-sxsw-poster",
    caption: "The Beehive, at SXSW",
  },
  {
    image: "/media/posters/matt-corby-tour-poster",
    caption: "Matt Corby, Telluric Tour",
  },
  { image: "/media/posters/spooky-mansion-poster", caption: "Spooky Mansion" },
  {
    image: "/media/posters/welcome-campers-s3-poster",
    caption: "Welcome Campers, Season 3",
  },
  {
    image: "/media/posters/phox-on-the-house-poster",
    caption: "Phox, On The House",
  },
  { image: "/media/posters/the-wick-lineup-poster", caption: "The Wick" },
];

export const certifications = [
  "Microsoft 365 Project Management",
  "Atlassian Agile Project Management Professional",
  "Anthropic AI Fluency: Framework & Foundations",
];

export const education = "BA, Communication, The Ohio State University";
