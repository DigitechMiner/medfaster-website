export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  rating: number;
};
export const testimonials: Testimonial[] = [
  {
    quote:
      "Seeing every candidate's verification status up front has made our compliance checks much simpler, which gives our entire team peace of mind.",
    name: "Maria R.",
    role: "Compliance Officer",
    rating: 3,
  },
  {
    quote:
      "KeRaeva has shortened our hiring process noticeably. The AI matching and interview scorecards save us hours of screening.",
    name: "Dr. James Chen",
    role: "Chief Medical Officer",
    rating: 5,
  },
  {
    quote:
      "Finally, a platform that understands healthcare recruitment. The credential verification alone is worth the investment.",
    name: "Sarah Mitchell",
    role: "HR Director",
    rating: 4,
  },
];

export type DashboardFeature = { screen: string; title: string; description: string };
export const dashboardFeatures: DashboardFeature[] = [
  {
    screen: "/img/recruiter/candidate-pipeline.webp",
    title: "Candidate Pipeline",
    description: "Follow every role from Open to Reviewing, Shortlisted, Interview and Hired, with each applicant's AI interview score beside their name.",
  },
  {
    screen: "/img/recruiter/ai-scorecard.webp",
    title: "AI Interview Scorecards",
    description: "Read each candidate's AI interview summary, strengths, risk flags and category scores before you decide.",
  },
  {
    screen: "/img/recruiter/shift-rotation.webp",
    title: "Shift Templates & Rotations",
    description: "Set shift times once, build a repeating rotation and see who works which days across the cycle.",
  },
  {
    screen: "/img/recruiter/jobs-list.webp",
    title: "Jobs at a Glance",
    description: "See every role with its dates, shift, hires against openings, applications and status in one list.",
  },
];

export type HiringStep = { title: string; description: string };
export const hiringSteps: HiringStep[] = [
  {
    title: "Automated Screening",
    description:
      "AI parses resumes into structured profiles, with licences and documents collected upfront, so you spend less time on manual review.",
  },
  {
    title: "Smart Matching",
    description:
      "Get a ranked shortlist of top-fit candidates, matched by skills, experience, location and availability.",
  },
  {
    title: "AI-Powered Interviews",
    description:
      "Candidates complete structured AI interviews, assessed consistently on communication, confidence and accuracy of answers.",
  },
  {
    title: "AI Scorecards",
    description:
      "Review category scores, strengths and interview results for every candidate in one scorecard.",
  },
  {
    title: "Built-in Trust Layer",
    description:
      "Every profile shows verification status, uploaded credentials and AI interview results before you hire.",
  },
];
