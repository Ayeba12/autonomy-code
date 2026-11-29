/**
 * The Audit workbook landing page (/audit-workbook): a visitor leaves a
 * first name and an email, and the workbook is sent to them as a PDF.
 *
 * Copy is DK's, from the landing page design of 26 November 2026 and the
 * workbook itself. Three things were changed to match the site: the brand
 * spelling NO GraGra, the contact address, and "made to print" (the PDF
 * is not fillable).
 */

/** The workbook, under a name nobody can guess; /downloads/ is not indexed. */
export const AUDIT_WORKBOOK_PDF = "/downloads/audit-workbook-1c42f717c7c9.pdf";

/** The MailerLite group these readers join. */
export const AUDIT_WORKBOOK_GROUP = "Audit Workbook";

export const AUDIT_CONTACT_EMAIL = "info@theautonomycode.com";

export const auditWorkbook = {
  label: "Annual Reset 4.0 · Audit",
  hero: {
    eyebrow: "The Audit workbook",
    title: { plain: "Before you set one goal for next year,", strong: "look at the year you lived." },
    lead: "The Audit workbook takes you through your year in four phases, slowly and honestly, until you can see where your patterns come from.",
    line: { plain: "You are not behind.", strong: "Sometimes you just have not looked." },
    /** The workbook in four figures; the hours are DK's own estimate. */
    facts: [
      { figure: "28", label: "pages" },
      { figure: "4", label: "phases" },
      { figure: "7", label: "parts" },
      { figure: "5", label: "hours, across a week" },
    ],
    image: {
      src: "/images/audit/audit-trail.webp",
      alt: "",
    },
  },
  /** The workbook itself, shown as an object: the cover and two inside pages. */
  preview: {
    cover: { src: "/images/audit/workbook-cover.webp", alt: "The Audit workbook cover: Audit, the WAIT Audit, Where am I today?" },
    pages: [
      { src: "/images/audit/workbook-page-phase.webp", alt: "An inside page: Phase 1, Clear your head, then check the evidence" },
      { src: "/images/audit/workbook-page-snapshot.webp", alt: "An inside page: Phase 4, The Snapshot" },
    ],
    caption: "The cover and two of its 28 pages.",
  },
  form: {
    title: "Get the Audit workbook",
    lead: "Tell us where to send it. Your download link arrives by email.",
    consent: "Yes, email me the workbook and occasional notes from DK Jonah. I can unsubscribe at any time.",
    submit: "Send me the workbook",
    format: "A PDF to print",
    success: {
      title: "Check your inbox.",
      body: "Your Audit workbook is on its way. Open the email, download it, and put Phase 1 in your diary.",
      note: "Nothing there after a few minutes? Look in spam, or write to",
    },
    error: "Something went wrong and the workbook was not sent. Please try again, or write to",
  },
  quote: { before: "You are learning from the most important book, the book called", word: "You" },
  why: {
    title: "Why look back first",
    body: [
      "Most of us end a year the same way. We write new goals, pick a word for the year, buy a new planner, and promise ourselves that next year will be different. Then February comes, and we are standing where we stood before.",
      "That is not because you are lazy. It is because the new goals were set on top of the same year, the same habits and the same lines you have always held. Nothing underneath changed, so nothing on top could hold.",
    ],
    close: { strong: "So before we set anything new, we stop.", plain: "This audit is the pause." },
    image: {
      src: "/images/reset/reset-move-audit.webp",
      alt: "Graphite sketch of a woman with a magnifying glass, tracing footprints across an open ledger back to the first one, in gold",
    },
  },
  inside: {
    title: "What is inside",
    lead: "Four phases, done over one week. Every part tells you why you are doing it and how.",
    cta: "Get the workbook",
    phases: [
      {
        label: "Phase 1",
        parts: "Parts 1 and 2",
        time: "90 minutes to 2 hours",
        title: "Clear your head, then check the evidence",
        body: "A Mindless Flow to empty your head. Then what you say is important, set beside where your time went, month by month.",
      },
      {
        label: "Phase 2",
        parts: "Part 3",
        time: "About 60 minutes",
        title: "The year I lived",
        body: "The year as it went, not the year as planned. Your highlights, what worked, what drained you, and your eight LifeClusters.",
      },
      {
        label: "Phase 3",
        parts: "Parts 4, 5 and 6",
        time: "About 90 minutes",
        title: "Go underneath the year",
        body: "Patterns, Signalberg and Trace. You follow one pattern back to the line that holds it in place, and ask who set it.",
      },
      {
        label: "Phase 4",
        parts: "Part 7",
        time: "About 45 minutes",
        title: "The Snapshot",
        body: "Your year and its Source, in one place and in your own words. You close by answering one question honestly: HAWFA?",
      },
    ],
  },
  not: {
    title: "What it is not",
    items: [
      { lead: "Not a test.", text: "There is no score and nobody is marking it." },
      { lead: "Not a list of boxes to tick.", text: "Every answer is in your own words." },
      { lead: "Not a quick fix.", text: "It takes a week because a year took a year." },
      { lead: "Not a verdict.", text: "You are not judging yourself. You are collecting data." },
    ],
  },
  time: {
    title: "How long it takes",
    body: [
      { text: "About five hours, spread across a week, one phase at a time." },
      {
        lead: "Short on time?",
        text: "Questions marked Essential are the minimum route. They take about two hours and still bring you to your Snapshot.",
      },
      { text: "If you stop and come back days later, carry on from the next page. You are not aiming for a perfect streak." },
    ],
  },
  how: {
    title: "How it works",
    steps: [
      { title: "Tell us where to send it", body: "Your name and email, and the link comes to your inbox." },
      {
        title: "Download it and make it yours",
        body: "Print it and use a pen if you can. Writing by hand slows you down, and that is the point.",
      },
      { title: "Do one phase at a time", body: "Grab a coffee, get comfortable, and put each phase in your diary." },
      { title: "Keep your Snapshot", body: "Phase 4 is what you carry forward into whatever you plan next." },
    ],
  },
  who: {
    title: "Who it is for",
    body: [
      "You are tired of being tired and fed up of being fed up. You know you could do better, but you cannot say what better is, or what keeps holding you back.",
      "You do not need more motivation. You need to see what is underneath, so that what you build next can hold.",
    ],
    image: {
      src: "/images/about/about-window.webp",
      alt: "Graphite sketch of a woman seated by a tall window, looking out over still water at first light",
    },
  },
  next: {
    eyebrow: "Next in the Annual Reset",
    title: "Align, then Anchor",
    body: "The Audit finds the Source. In Align you decide which lines to keep, drop or rewrite, and define your Standard. In Anchor you build the structure that holds it.",
    cta: "Get the workbook",
  },
  host: {
    title: "From DK Jonah",
    body: "DK Jonah is a Knowledge Architect, brand strategist, coach and author of NO GraGra. Over 15 years of practice she has trained more than 300 people.",
    image: { src: "/images/dk-jonah-portrait.webp", alt: "DK Jonah" },
  },
};
