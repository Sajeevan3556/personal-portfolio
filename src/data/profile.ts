export const profile = {
  name: "Sajeevan Alagendirarajah",
  headline: "Software Architect & Engineering Leader",
  supporting:
    "Designing scalable, secure and reliable distributed systems across financial technology, digital assets and enterprise software.",
  role: "Associate Architect",
  company: "ZeroBeta",
  experience: "9+ years",
  location: "Sri Lanka",
  domain: "sajeevan3556.com",
  email: "sajeevan3556@gmail.com",
  linkedin: "https://www.linkedin.com/in/sajeeevan/",
  github: "https://github.com/Sajeevan3556",
  facebook: "https://www.facebook.com/sajeevan.alagendirarajah",
  x: "https://x.com/sajeevan_offl",
  photography: "https://www.facebook.com/AJstyle3556",
  phone: { show: false, number: "" },
  resume: {
    url: "/documents/sajeevan-alagendirarajah-cv.pdf",
    updated: "2026-12-06",
  },
};

type Recommendation = {
  name: string;
  designation: string;
  organization: string;
  text: string;
  relationship: string;
  linkedin: string;
  approved: boolean;
};
export const recommendations: Recommendation[] = [];

export const education = [
  [
    "Master of Business Administration (MBA)",
    "University of West London",
    "2018–2019",
  ],
  [
    "BSc (Hons) Engineering · Computer Science & Engineering",
    "University of Moratuwa",
    "2013–2017",
  ],
  [
    "BCS Higher Education Qualification",
    "ESOFT School of Computing",
    "2012–2013",
  ],
];

export const wesEvaluation = {
  evaluator: "World Education Services (WES)",
  credential: "Master of Business Administration (MBA)",
  institution: "University of West London",
  equivalency: "Master’s degree",
};

export const development = [
  "BCS Level 4 Certificate in IT",
  "Machine Learning (Stanford / Coursera)",
  "Kubernetes: Basic Architecture (Coursera)",
  "AWS Developer Associate training",
];

export const awards = [
  {
    title: "Winner · Yarl Geek Challenge Senior, Season 5",
    organizer: "Yarl IT Hub",
    date: "2016-11-19",
    dateLabel: "19 November 2016",
  },
];
