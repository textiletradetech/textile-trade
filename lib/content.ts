export type Milestone = { date: string; title: string; body: string }

// Real dates only, each from a commit. App repo: textile-trade-frontend. Website repo: this one.
export const MILESTONES: Milestone[] = [
  {
    // app repo c139f6e (initial commit) and 986d833 (project structure)
    date: "2026-01-12",
    title: "Work on the app begins",
    body: "Development of the Textile Trade mobile app begins.",
  },
  {
    // app repo 8fa4398 "realtime chat for application using supabase"
    date: "2026-01-26",
    title: "Realtime chat arrives",
    body: "Buyers and sellers can talk to each other inside the app, live.",
  },
  {
    // website repo e073103 / a0e7d5e (initial commits), ecba1cd (smart download redirect)
    date: "2026-07-08",
    title: "The website starts",
    body: "The first version of textiletrade.in, with a download link that sends you to the right app store.",
  },
  {
    // app repo 488c5a9 (2026-08-13) + c4365a7 (2026-08-14); website 5bb3b2c (2026-08-11) invite landing page
    date: "2026-08-14",
    title: "Group invites open with one tap",
    body: "Invite links take people straight into a trade group, in the app or on the web.",
  },
  {
    // app repo 1cfaa56, 6f1f6ab, 74d7285 (all 2026-09-21): verified badge, GST auto-fill, legal name and check date
    date: "2026-09-21",
    title: "GST verification and the verified badge",
    body: "A business's verified legal name and check date now show on its profile.",
  },
  {
    // app repo f991d6e "chore: release 1.5.0" and merge 14aa0e9 (2026-09-26)
    date: "2026-09-23",
    title: "App version 1.5.0",
    body: "A release focused on speed and a smoother browse experience.",
  },
]
