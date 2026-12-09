// The first five blog articles. They are copied into the admin panel once
// (cms/migrations/*_launch_blog_posts.ts) and edited there afterwards.
// Product claims stick to features that exist in the KeRaeva apps today, and
// no other company or platform is named.

export type ArticleBlock = { h2: string } | { p: string } | { ul: string[] };

export type LaunchPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedDate: string;
  tags: string[];
  featured?: boolean;
  cover: { path: string; alt: string };
  body: ArticleBlock[];
};

export const LAUNCH_POSTS: LaunchPost[] = [
  {
    slug: "why-healthcare-hiring-feels-broken-in-canada",
    title: "Why Healthcare Hiring Feels Broken in Canada, and What Actually Helps",
    excerpt: "Staff shortages, burnout and slow hiring are squeezing hospitals, clinics and care homes. Here's where the process breaks down and what a better system looks like.",
    publishedDate: "2026-11-17T12:00:00.000Z",
    tags: ["Healthcare staffing", "Hiring", "Canada"],
    featured: true,
    cover: { path: "/images/blog/healthcare-hiring-canada.webp", alt: "A recruiter working at her computer" },
    body: [
      { p: "Ask anyone who runs a hospital unit, a clinic or a care home what keeps them up at night, and the answer is rarely the budget alone. It's the open shift on Saturday night, the posting that has sat unfilled for weeks, and the team members picking up one more overtime shift than they should." },
      { h2: "The problems behind the headlines" },
      { p: "Healthcare workforce shortages across Canada are well documented. For the people doing the hiring, though, the shortage shows up as a set of everyday frictions:" },
      {
        ul: [
          "**Slow hiring cycles.** Postings, phone screens, interviews and paperwork can stretch over weeks, and strong candidates accept other offers in the meantime.",
          "**Last-minute gaps.** Sick calls and surges leave managers working through phone lists and group texts to find cover.",
          "**Burnout on existing teams.** When gaps aren't filled, the same people absorb the extra hours, and some of them leave the profession.",
          "**The cost of short-term cover.** Premium rates for temporary staff add up quickly, especially when they become the default rather than the exception.",
          "**Disconnected tools.** Job boards, spreadsheets, email and messaging apps each hold part of the picture, and nothing is in one place.",
        ],
      },
      { h2: "What professionals are dealing with" },
      { p: "The other side of the market is just as frustrated. Nurses, care aides and allied health professionals want flexibility and clear information: what the shift is, where it is, what it pays and whether they've got it. Too often they send applications into silence and spend their time chasing updates." },
      { h2: "What actually helps" },
      { p: "There's no single fix for a national shortage, but a lot of lost time can be won back by changing how hiring and shift cover work day to day:" },
      {
        ul: [
          "Put open roles and urgent shifts in front of available professionals straight away, instead of through a chain of phone calls.",
          "Let professionals respond with a clear accept or decline, so managers know where they stand.",
          "Screen candidates consistently and early, so recruiters spend their time on the most promising people.",
          "Keep conversations, applications and shift details in one place for both sides.",
          "Make getting paid simple and transparent for professionals.",
        ],
      },
      { h2: "How KeRaeva approaches it" },
      { p: "KeRaeva is an AI-powered healthcare workforce platform for Canada. Organizations can post jobs and **urgent shifts**, invite professionals directly and work with their own **in-house pool**. Candidates can complete an **AI interview**, and recruiters get a **scorecard** to review with each application. Professionals can see where every application stands, chat with employers, check in to their shifts and manage their earnings in an **in-app wallet** with Stripe withdrawals." },
      { p: "None of this replaces good managers or experienced recruiters. The aim is to take repetitive, manual work off their plates so they can focus on people." },
      { p: "**Want to see it for your organization?** Request a demo and we'll walk you through it." },
    ],
  },
  {
    slug: "fill-urgent-healthcare-shifts-faster",
    title: "Filling Urgent Shifts Without the Last-Minute Phone Tree",
    excerpt: "A sick call at 5 a.m. shouldn't mean an hour of phone calls. Here's a faster, calmer way to cover urgent healthcare shifts.",
    publishedDate: "2026-11-20T12:00:00.000Z",
    tags: ["Urgent shifts", "Scheduling", "Workforce management"],
    cover: { path: "/images/blog/urgent-shifts.webp", alt: "A smiling nurse in blue scrubs" },
    body: [
      { p: "It's early morning, a team member has called in sick and the shift starts in three hours. For many healthcare managers, what happens next is a familiar routine: scroll through a contact list, call people one by one, leave voicemails, message a group chat and hope someone says yes in time." },
      { p: "It usually works in the end. But it's slow and stressful, it's hard to keep track of, and it tends to lean on the same few reliable people again and again." },
      { h2: "Why the old way struggles" },
      {
        ul: [
          "**It's one call at a time.** Every missed call or \"no\" costs minutes you don't have.",
          "**Answers are scattered.** Replies come back by text, voicemail and word of mouth, so it's easy to double-book or miss someone.",
          "**The load isn't shared.** The people most likely to answer get asked most often, which adds to burnout.",
          "**There's no record.** It's hard to look back and see who was asked, who answered and how long it took.",
        ],
      },
      { h2: "A better pattern for urgent cover" },
      { p: "The most effective approach combines speed with clarity:" },
      {
        ul: [
          "**Share, don't dial.** Offer the shift to every suitable professional at once.",
          "**Ask for a clear answer.** A simple accept or decline removes the guesswork.",
          "**Start with people you know.** Offer it to your own team and trusted pool first, then more widely if needed.",
          "**Confirm who's there.** A check-in at the start of the shift closes the loop.",
        ],
      },
      { h2: "How KeRaeva handles urgent shifts" },
      { p: "On KeRaeva, organizations can post an **urgent job** and professionals see it in the app, where they can **accept or decline**. Managers can also send **job invites** to specific professionals and keep an **in-house pool** of people they already trust. When the shift starts, professionals **check in** from the app within the check-in window, so managers can see who has arrived." },
      { p: "The result is fewer calls, clearer answers and a record of every shift, without changing how your team delivers care." },
      { h2: "Tips for any team" },
      {
        ul: [
          "Agree in advance on who gets offered urgent shifts first, and write it down.",
          "Rotate offers so the same people aren't always carrying the load.",
          "Keep shift details complete: unit, start time, role and any requirements.",
          "Review your urgent shifts each month to spot patterns you can plan for.",
        ],
      },
    ],
  },
  {
    slug: "ai-interviews-and-scorecards-in-healthcare-hiring",
    title: "AI Interviews and Scorecards: Faster Screening Without Cutting Corners",
    excerpt: "Screening every applicant by phone doesn't scale. Here's how AI interviews and scorecards help healthcare recruiters move faster while people stay in charge of the decisions.",
    publishedDate: "2026-11-24T12:00:00.000Z",
    tags: ["KeRaeva AI", "Recruiting", "Screening"],
    cover: { path: "/images/blog/ai-interviews.webp", alt: "A smiling doctor with a stethoscope" },
    body: [
      { p: "For many healthcare recruiters, the first stage of hiring takes the most time: reading applications, booking phone screens and asking the same opening questions over and over. When a role attracts lots of applicants, good candidates can wait days just to have that first conversation." },
      { h2: "The screening bottleneck" },
      { p: "Early screening matters because it decides who moves forward. Doing it all by hand creates problems:" },
      {
        ul: [
          "**Scheduling delays.** Finding a time that works for both sides can take longer than the call itself.",
          "**Inconsistency.** Different interviewers ask different questions, which makes candidates hard to compare.",
          "**Lost candidates.** In a tight market, the professionals who hear back first are the ones most likely to say yes.",
        ],
      },
      { h2: "What an AI interview does" },
      { p: "An AI interview gives every candidate the same structured first conversation, and they can complete it whenever suits them. Instead of waiting for a phone screen, a candidate can do their interview the same day they apply." },
      { h2: "What the scorecard adds" },
      { p: "After the interview, recruiters get a **scorecard** to review with the application. It makes candidates easier to compare and helps recruiters decide where to spend their time. It doesn't make the hiring decision for them." },
      { h2: "Keeping people in charge" },
      { p: "AI in hiring has to be used responsibly. These are the principles we think matter most:" },
      {
        ul: [
          "**Recruiters make the decisions.** The scorecard is one input, alongside experience, references and the recruiter's own judgement.",
          "**The same questions for everyone.** Structured interviews are fairer than improvised screens.",
          "**On the candidate's schedule.** Shift workers shouldn't have to take a call between patients.",
        ],
      },
      { h2: "How it works on KeRaeva" },
      { p: "On KeRaeva, candidates can complete an **AI interview** as part of applying, and recruiters see the **scorecard** together with the candidate's application. Clear application statuses keep everyone informed as candidates move from applied to invited, interview and accepted. Recruiters spend less time on repetitive first calls and more time talking with the people most likely to be a great fit." },
      { p: "Every AI feature is explained on the **KeRaeva AI** page." },
    ],
  },
  {
    slug: "what-healthcare-professionals-want-from-a-job-app",
    title: "What Healthcare Professionals Want From a Job App: Control, Clarity and Getting Paid",
    excerpt: "Nurses, care aides and allied health professionals want flexible work without the guesswork. Here's what makes a job app genuinely useful to them.",
    publishedDate: "2026-11-27T12:00:00.000Z",
    tags: ["Healthcare professionals", "Careers", "Flexible work"],
    cover: { path: "/images/blog/professionals-job-app.webp", alt: "A doctor talking with an older patient on a hospital staircase" },
    body: [
      { p: "Healthcare professionals are in demand across Canada, and many are choosing more flexibility in when and where they work. Yet finding that work is often harder than it should be: applications disappear into silence, shift details are vague, and getting paid can involve more admin than the shift itself." },
      { p: "When we talk with nurses, personal support workers and other professionals, the same priorities keep coming up." },
      { h2: "1. Knowing where every application stands" },
      { p: "Few things are as frustrating as not knowing whether anyone has read your application. Clear statuses, from applied and invited to interview and accepted, mean less chasing and less uncertainty." },
      { h2: "2. Saying yes or no on your own terms" },
      { p: "Flexibility only works if professionals can choose. Being able to **accept or decline** an urgent shift or a job invite quickly, without an awkward phone call, puts control where it belongs." },
      { h2: "3. Talking directly to the employer" },
      { p: "Questions about parking, the unit or what to bring shouldn't need an email chain. Built-in **chat** keeps the conversation next to the job." },
      { h2: "4. Getting paid without the hassle" },
      { p: "Picking up shifts is easier when getting paid is simple. An **in-app wallet** with withdrawals through Stripe makes earnings easy to see and move." },
      { h2: "5. A quick, fair first step" },
      { p: "An **AI interview** that can be done at any time means professionals don't have to fit a phone screen around their shifts. Recruiters get a scorecard, and candidates get a faster start." },
      { h2: "Small things that add up" },
      {
        ul: [
          "**Saved jobs** to come back to later.",
          "**Shift check-in** right from your phone.",
          "**Referrals** to bring trusted colleagues on board.",
        ],
      },
      { h2: "Try KeRaeva" },
      { p: "The KeRaeva app is live on Android through Google Play and on iPhone through the App Store. Download it to find jobs and shifts across Canada, apply in a few taps and keep everything, from your applications to your earnings, in one place." },
    ],
  },
  {
    slug: "staffing-agency-job-board-or-workforce-platform",
    title: "Agencies, Job Boards or a Workforce Platform? A Practical Guide for Healthcare Employers",
    excerpt: "Every way of finding healthcare staff has trade-offs. Here's how staffing agencies, job boards and workforce platforms compare, and what to look for before you choose.",
    publishedDate: "2026-12-01T12:00:00.000Z",
    tags: ["Healthcare staffing", "Buying guide", "Workforce management"],
    cover: { path: "/images/blog/choosing-a-workforce-platform-v2.webp", alt: "Sample KeRaeva app screen showing a recommended Registered Nurse job" },
    body: [
      { p: "Healthcare organizations have more ways than ever to find staff, and each one solves a different problem. Choosing well starts with being clear about what you need: permanent hires, reliable short-notice cover, or both." },
      { h2: "Traditional staffing agencies" },
      { p: "Agencies can supply workers quickly and take on much of the admin. That convenience usually comes at a premium, and you often have less say in who arrives and less of an ongoing relationship with the people who work your shifts. For many organizations, agency staff work best as a safety net rather than the everyday plan." },
      { h2: "General job boards" },
      { p: "Job boards are good at reaching a wide audience for permanent roles. But they're built for posting jobs and collecting applications, not for urgent shifts, screening or scheduling. Once applications arrive, recruiters still do most of the work by hand." },
      { h2: "Spreadsheets, phone lists and group chats" },
      { p: "Many teams run on homegrown tools that cost nothing and are flexible. The hidden cost is time: they depend on individual managers, they're hard to hand over, and they leave little record of what happened." },
      { h2: "Workforce platforms" },
      { p: "A healthcare workforce platform brings hiring and shift cover together and connects organizations directly with professionals. The best ones help with both halves of the job: finding the right people and filling shifts quickly." },
      { h2: "What to look for" },
      {
        ul: [
          "**Made for healthcare.** Roles, shifts and workflows should match how care is actually delivered.",
          "**Urgent shift tools.** Can you reach available professionals quickly and get a clear accept or decline?",
          "**Your own people first.** Can you invite professionals directly and keep an in-house pool?",
          "**Consistent screening.** Is there a structured way to screen candidates early?",
          "**A good experience for professionals.** If the app is frustrating, the best people won't use it.",
          "**Visibility.** Can you see application statuses and shift check-ins in one place?",
          "**A focus on Canada.** Local focus matters for the roles, regions and people you hire.",
        ],
      },
      { h2: "Where KeRaeva fits" },
      { p: "KeRaeva is a workforce platform for Canadian healthcare. Organizations can post jobs and **urgent shifts**, send **job invites**, build an **in-house pool** and review **AI interview scorecards**. Professionals can accept or decline work, chat with employers, check in to shifts and get paid through an **in-app wallet**. It's designed to sit at the centre of how you hire and fill shifts, with other options there as a back-up when you need them." },
      { p: "**See whether it fits your organization.** Request a demo and we'll show you how it works for your team." },
    ],
  },
];
