import { registrationPeriod } from "@/lib/bootcamp/registration";

export const bootcampBenefits = [
  { title: "Exclusive Mentoring", description: "Get focused, personalized guidance from experts in groups of only six participants." },
  { title: "Real-World Practice", description: "Apply your skills in a hands-on deck-building session at the end of the program." },
  { title: "Learn Directly from Experts", description: "Join live sessions led by experienced consulting professionals." },
  { title: "Built for Ambitious Learners", description: "Beginner or intermediate, you belong here if you’re eager to learn." },
  { title: "Structured Problem-Solving", description: "Define problems, investigate root causes, build issue trees, and develop hypothesis-driven approaches." },
  { title: "Strategic Business Analysis", description: "Explore market trends, customer needs, competitor positioning, market sizing, and strategic alternatives." },
  { title: "Data-Driven Decision-Making", description: "Interpret datasets, evaluate business performance, understand financial models, and assess scenarios." },
  { title: "Consulting Communication", description: "Use the SCQA framework to structure a compelling narrative, build decks, and communicate recommendations." },
];

export const speakerSessions = [
  { period: "4 January 2027", name: "Speaker Session #1", theme: "The Consulting Mindset: Every Great Solution Starts with the Right Questions" },
  { period: "7 January 2027", name: "Speaker Session #2", theme: "The Strategy Lab: Turn Problems into Strategic Possibilities" },
  { period: "10 January 2027", name: "Special Speaker Session", theme: "Beyond the Classroom: Learn from the People Behind the Practice" },
  { period: "13 January 2027", name: "Speaker Session #3", theme: "The Insight Engine: Turn Data into Decisions" },
  { period: "16 January 2027", name: "Speaker Session #4", theme: "The Deck Studio: Great Analysis Deserves a Great Story" },
];

export const timelineBootcampData = [
  { period: registrationPeriod, description: "Consulting Bootcamp Registration (Extended)" },
  ...speakerSessions.map(({ period, name }) => ({ period, description: name })),
  { period: "22–24 January 2027", description: "Mentoring Session & Mock Pitching" },
  { period: "31 January 2027", description: "Final Pitching + Awarding Day" },
];
