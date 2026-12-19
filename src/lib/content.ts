// All page copy lives here. Sources: the "VerifyStartup website copy" PDF and the
// verifystartup.com pages. Edit text here, not in the components.

import type { AssetKey } from '@/components/Assets'

export type Audience = 'Founders' | 'Investors' | 'Both'

export interface Card {
  title: string
  text: string
  for?: Audience
  note?: string
  icon?: string
  asset?: AssetKey
}

export const ROUTES = {
  home: '/',
  founders: '/founders',
  investors: '/investors',
  check: '/investor-readiness-score',
  faq: '/founders#faq', // the FAQ is on the startup and investor pages, not the home page
  pricing: '/founders#pricing', // full plans and the comparison live on the startup page
  login: 'https://verifystartup.com/login',
  contact: 'https://verifystartup.com/contact',
  terms: 'https://verifystartup.com/terms-of-service',
  privacy: 'https://verifystartup.com/privacy-policy',
  support: 'mailto:support@verifystartup.com',
} as const

/** Short, direct button labels used across the site. */
export const CTA = {
  start: 'Get started',
  login: 'Log in',
  score: 'Free readiness score',
  startup: 'Join as a startup',
  investor: 'Join as an investor',
  investorFree: 'Join free as an investor',
} as const

/* ------------------------------------------------------------------ */
/* Landing page                                                        */
/* ------------------------------------------------------------------ */

export const home = {
  hero: {
    title: 'The verified record for Indian startups.',
    subtitle:
      'Startups keep filings, cap table and compliance in one data room, and VerifyStartup reviews it. Investors see the proof before the first call.',
    paths: [
      { label: 'For startups', text: 'Get your papers checked and Verified', to: ROUTES.founders },
      { label: 'For investors', text: 'Find startups that are already checked. Free.', to: ROUTES.investors },
    ],
    slides: [
      {
        key: 'startups',
        label: 'For startups',
        card: 'Get your papers checked and Verified',
        photo: 'cta',
        alt: 'A founder shaking hands with an investor across a desk',
        title: 'Is your startup ready for investors?',
        subtitle: 'Keep filings, cap table and compliance in one data room. VerifyStartup reviews your documents and gives your profile the Verified badge.',
        primary: { label: CTA.start, to: ROUTES.login },
        secondary: { label: CTA.score, to: ROUTES.check },
        more: ROUTES.founders,
      },
      {
        key: 'investors',
        label: 'For investors',
        card: 'Find startups that are already checked. Free.',
        photo: 'hero-investor',
        imgPos: 'object-[62%_50%] sm:object-[60%_20%]',
        alt: 'An investor listening to a group of founders at a startup event',
        title: 'Invest only in verified startups.',
        subtitle: 'Every startup here has had its filings, share records and tax papers checked by VerifyStartup. Join free.',
        primary: { label: CTA.investorFree, to: ROUTES.login },
        secondary: { label: 'See investor features', to: ROUTES.investors },
        more: ROUTES.investors,
      },
    ],
  },

  sides: {
    title: 'Startups and investors, on the same record',
    text: 'Startups prepare their papers and decide who sees them. Investors open those papers with permission and track each deal, so both sides work from the same checked files.',
  },

  problem: {
    title: 'Paperwork slows down every round',
    subtitle:
      'Founders and investors both lose weeks to scattered papers, missed filings and follow-ups that never end.',
    cards: [
      { title: 'Papers are everywhere.', text: "Company papers sit in Google Drive, WhatsApp chats and the CA's email, so nobody can find them quickly.", for: 'Founders', asset: 'scattered' },
      { title: 'Filings get missed.', text: 'A late GST, TDS or company filing brings a fine, and investors start asking difficult questions.', for: 'Founders', asset: 'missed' },
      { title: 'Nobody has checked the papers.', text: 'Investors find it hard to trust papers that nobody has ever reviewed.', for: 'Both', asset: 'unreviewed' },
      { title: 'Checking a startup takes days.', text: 'Investors read every document and filing themselves before they take the first call.', for: 'Investors', asset: 'slow' },
      { title: 'Deals get lost in chats.', text: 'Questions, files and terms are spread across email and WhatsApp, so important things get missed.', for: 'Both', asset: 'chats' },
      { title: 'No updates after investing.', text: 'Once the money is in, investors keep chasing founders for filings and updates.', for: 'Investors', asset: 'stale' },
    ] satisfies Card[],
  },

  solution: {
    startups: {
      title: 'How VerifyStartup helps startups',
      subtitle: 'A data room for every paper, compliance tracked all year, and the Verified badge investors look for.',
    },
    investors: {
      title: 'How VerifyStartup helps investors',
      subtitle: 'Startups whose papers VerifyStartup has reviewed, one pipeline for every deal, and portfolio updates. Free for investors.',
    },
    title: 'How VerifyStartup helps',
    subtitle:
      'Startups get a data room, compliance tracking and the Verified badge. Investors get verified deal flow, a deal pipeline and portfolio updates, free.',
    cards: [
      { title: 'One data room for every paper.', text: 'Upload company, tax, finance and pitch papers once. Your CA, CS or HR lead can add the papers they look after.', for: 'Founders', asset: 'dataroom' },
      { title: 'Compliance tracked all year.', text: 'GST, TDS and company filing dates in one calendar, with a reminder before each one.', for: 'Founders', asset: 'reminders' },
      { title: 'Reviewed by VerifyStartup.', text: 'We review your documents and add the Verified badge to your profile, so investors can trust what they open.', for: 'Founders', asset: 'verified' },
      { title: 'Share on your terms.', text: 'Send investors a secure link to your data room and switch it off whenever you want.', for: 'Founders', asset: 'share' },
      { title: 'Verified deal flow.', text: 'Find startups whose documents VerifyStartup has already reviewed, so the first call is about the business.', for: 'Investors', asset: 'checked' },
      { title: 'Every deal in one pipeline.', text: 'Move each startup from first call to term sheet, with notes, files and chat kept together.', for: 'Investors', asset: 'deal' },
      { title: 'Portfolio updates in one view.', text: "See each startup's filing status and send a reminder in one click.", for: 'Investors', asset: 'portfolio' },
      { title: 'Chat with founders.', text: 'Questions, files and deal terms stay in one thread for each deal.', for: 'Investors', asset: 'chat' },
    ] satisfies Card[],
  },

  steps: {
    eyebrow: 'How it works',
    title: 'Three steps to a Verified profile',
    text: 'Sign up, add your papers and get them checked. Investors open the result through a link you control.',
    items: [
      { title: 'Enter your company CIN', text: 'Sign up with Google or your work email and enter your CIN. We fetch your company details from MCA and start onboarding.', asset: 'cin' as AssetKey, action: { label: 'Start onboarding', to: ROUTES.login } },
      { title: 'Add your papers', text: 'Upload once, or invite your CA, CS or HR lead to add what they look after. Files sort into company, tax, finance and pitch.', asset: 'dataroom' as AssetKey, action: { label: 'Open your data room', to: ROUTES.login } },
      { title: 'Get Verified and share', text: 'VerifyStartup reviews your filings, share records and tax papers. Your profile gets the Verified badge, and investors open your papers through your link.', asset: 'share' as AssetKey, action: { label: 'Get Verified', to: ROUTES.login } },
    ],
    investor: { text: 'Investor? Joining is free. Open verified startups and track every deal in one place.', label: CTA.investorFree, to: ROUTES.login },
  },

  calendar: {
    title: 'A year of due dates, tracked for you',
    subtitle:
      'GST and TDS are due every month and company filings every year. VerifyStartup keeps the dates and reminds you before each one, so you avoid late fees.',
    note: 'Sample year for a small private limited company. Your dates depend on your registrations.',
  },

  closing: {
    title: 'The verified record for Indian startups',
    subtitle: 'Investors join free. Startups can start with the 10-minute readiness score, with nothing to upload.',
    share: "Know a founder who's raising? Send them this page.",
  },
}

/** The two sides of the platform, shown together on the landing page. */
export const sides = [
  {
    key: 'startup',
    label: 'For startups',
    title: 'Get your papers checked and Verified.',
    asset: 'verified' as AssetKey,
    points: [
      'Data room sorted into company, tax, finance and pitch',
      'Document review by VerifyStartup and a Verified badge on your profile',
      'Reminders before GST, TDS and company filings',
      'Cap table, deal chat and share links you control',
    ],
    cta: { label: CTA.startup, to: ROUTES.login },
    more: { label: 'Startup features', to: ROUTES.founders },
  },
  {
    key: 'investor',
    label: 'For investors',
    title: 'See startups that are already checked.',
    asset: 'checked' as AssetKey,
    points: [
      'Startups whose documents VerifyStartup has reviewed',
      'Every deal tracked from first call to close',
      'Filing status for each startup, with one-click reminders',
      'Invite the founders you back with one request',
    ],
    cta: { label: CTA.investorFree, to: ROUTES.login },
    more: { label: 'Investor features', to: ROUTES.investors },
    dark: true,
  },
]

/* ------------------------------------------------------------------ */
/* Plans (from the in-app plan page, 6-month prices)                   */
/* ------------------------------------------------------------------ */

export const pricing = {
  title: "Plans",
  text: "Startups pick a plan for 3, 6 or 12 months. Investors use VerifyStartup free.",
  period: "for 6 months",
  periods: "Also available for 3 or 12 months.",
  plans: [
    {
      key: "starter",
      name: "Platform",
      blurb: "Get your company records in order, all in one place.",
      price: "₹7,999",
      cta: { label: "Choose Platform", to: ROUTES.login },
      lead: "What's included",
      features: [
        { title: "Data room", text: "Upload, organise and share every company document in one secure place.", icon: "FolderLock" },
        { title: "Cap table", text: "Shareholding and ESOP kept as one clean record.", icon: "PieChart" },
        { title: "Compliance tracking", text: "See which ROC, GST and TDS filings are done and what's missing.", icon: "CalendarCheck" },
        { title: "Team and modules", text: "Give finance, legal and HR to the right owners.", icon: "Users" },
        { title: "Investor relations", text: "Keep your existing investors updated from one place.", icon: "MessagesSquare" },
      ],
    },
    {
      key: "ready",
      name: "Platform + Due diligence",
      blurb: "Get verified, then connect with your investors and reach new ones.",
      price: "₹9,999",
      was: "₹19,999",
      deal: "50% off",
      badge: "Recommended",
      cta: { label: "Choose Platform + Due diligence", to: ROUTES.login },
      lead: "Everything in Platform, plus",
      features: [
        { title: "Due diligence and Verified badge", text: "VerifyStartup reviews your records, then your profile shows the Verified badge.", icon: "BadgeCheck" },
        { title: "Investor pipeline", text: "Track every investor you're pitching, from first call to term sheet.", icon: "Filter" },
        { title: "Investor campaigns", text: "Reach new angels and funds. Pay only when you run a campaign.", icon: "Megaphone", tag: "Pay as you go" },
      ],
      note: "Only verified startups can connect with investors and run campaigns.",
      featured: true,
    },
    {
      key: "investor",
      name: "Investors",
      blurb: "Find checked startups and manage the ones you back.",
      price: "Free",
      cta: { label: "Join free as an investor", to: ROUTES.login },
      lead: "What's included",
      features: [
        { title: "Verified startups", text: "Documents VerifyStartup has already reviewed.", icon: "BadgeCheck" },
        { title: "Deal tracking", text: "Every deal from first call to close.", icon: "GitCommitHorizontal" },
        { title: "Filing status", text: "See late filings and send reminders in one click.", icon: "AlarmClock" },
        { title: "Startups you already back", text: "Add startups you invested in before joining and track their filings and updates here.", icon: "LayoutGrid" },
        { title: "Team access", text: "Partners, fund managers and analysts.", icon: "Users" },
      ],
    },
  ],
  compare: [
    { group: "Workspace", rows: [
      { title: "Data room", text: "Upload, organise and share company documents", starter: true, ready: true },
      { title: "Company profile", text: "Details fetched from MCA and kept up to date", starter: true, ready: true },
      { title: "Cap table and ESOP", text: "Shareholding and option records in one place", starter: true, ready: true },
      { title: "Compliance tracking", text: "ROC, GST and TDS filings and what's missing", starter: true, ready: true },
      { title: "Team and module owners", text: "Assign finance, legal and HR to your team", starter: true, ready: true },
    ] },
    { group: "Verification", rows: [
      { title: "Due diligence review", text: "Records reviewed by VerifyStartup", starter: false, ready: true },
      { title: "Verified badge", text: "Shown on your profile to investors", starter: false, ready: true },
    ] },
    { group: "Investors", rows: [
      { title: "Investor pipeline", text: "Track investors from first call to term sheet", starter: false, ready: true },
      { title: "Investor relations", text: "Keep existing investors updated", starter: true, ready: true },
      { title: "Investor campaigns", text: "Reach new angels and funds", starter: false, ready: "Pay as you go" },
    ] },
  ] as { group: string; rows: { title: string; text: string; starter: boolean | string; ready: boolean | string }[] }[],
}

export const faq = [
  { q: 'Who can sign up?', a: 'Startups and investors. Create an account at verifystartup.com/login with Google or your work email.' },
  { q: 'Is the Investor Readiness Score free?', a: "Yes. It takes about 10 minutes and you don't upload anything. You answer questions about your filings, share records and papers, and you get a score with the gaps to fix first." },
  { q: 'Who checks my papers?', a: 'A Chartered Accountant (CA) or Company Secretary (CS) from the VerifyStartup team. They review your filings, share records and tax papers before the Verified badge goes on your profile.' },
  { q: 'What does the Verified badge tell an investor?', a: 'That VerifyStartup has reviewed your company papers and found them in order. Investors see it on your profile, so the first call can be about the business.' },
  { q: 'Who can see my documents?', a: 'Only people you allow. You share through a secure link, see who opened each file, and can stop access any time.' },
  { q: 'Where is my data stored?', a: 'On servers in India, with bank-level encryption.' },
  { q: 'What does it cost?', a: 'Investors use VerifyStartup free. Startups pick Platform at ₹7,999 or Platform + Due diligence at ₹9,999, each for 6 months. Plans also come in 3 and 12 months, and investor campaigns are pay as you go.' },
  { q: 'Can my CA or CS work inside VerifyStartup?', a: 'Yes. Your CA, CS or HR lead gets their own space to upload the papers they look after, so you are not the one forwarding files.' },
]

/* ------------------------------------------------------------------ */
/* Startup page                                                        */
/* ------------------------------------------------------------------ */

export const founders = {
  hero: {
    title: 'Get your startup ready for investors.',
    subtitle: 'Keep every company paper in one data room and your filings on time. VerifyStartup reviews your documents, so investors can trust what they open.',
    checks: ['All company papers in one data room', 'Document review by VerifyStartup', 'Verified badge on your profile'],
  },
  problem: {
    title: 'Where startups get stuck while raising',
    subtitle: 'The pitch goes well. Then small paper problems slow everything down.',
    cards: [
      { title: 'Papers are everywhere.', text: "Your company papers are spread across Google Drive, WhatsApp and your CA's email.", asset: 'scattered' },
      { title: 'Investors ask for everything at once.', text: 'A long list of documents arrives together, and you spend days hunting for each one.', asset: 'slow' },
      { title: 'Filings get missed.', text: 'One late GST, TDS or company filing can bring a fine and a lot of new questions.', asset: 'missed' },
      { title: "Share records don't match.", text: "The share records you keep and the records filed with the government don't tell the same story.", asset: 'unreviewed' },
      { title: "Sharing files isn't safe.", text: 'Papers sent by email or as zip files can be forwarded to anyone, and you never know who saw them.', asset: 'scattered' },
      { title: 'Replies take too long.', text: 'Investor questions and your answers get lost in long emails and chats, and the deal slows down.', asset: 'chats' },
    ] satisfies Card[],
  },
  solution: {
    title: 'How VerifyStartup helps you',
    subtitle: 'Your papers stay sorted and checked, so you can share them the day an investor asks.',
    cards: [
      { title: 'One data room for everything.', text: 'Upload your papers once. Your CA, CS and HR lead can add the papers they look after.', asset: 'dataroom' },
      { title: 'Reminders before every due date.', text: 'We track your GST, TDS and company filing dates and remind you before anything is late.', asset: 'reminders' },
      { title: 'Reviewed by VerifyStartup.', text: 'We review your papers and check that your share records match what is filed with the government. You get a Verified badge that investors can see.', asset: 'verified' },
      { title: 'Safe links you control.', text: 'Share papers through a secure link, see who opened each file, and stop access whenever you want.', asset: 'share' },
      { title: 'One chat for each deal.', text: 'Investor questions, your answers and the files stay together in one place.', asset: 'chat' },
      { title: 'Know where you stand.', text: 'The free Investor Readiness Score shows the gaps to fix first, before an investor finds them.', asset: 'score' },
    ] satisfies Card[],
  },
  features: {
    title: 'Your startup account',
    subtitle: 'Tools that keep your company papers ready and safe all year.',
    cards: [
      { title: 'Secure data room', text: 'All your company, tax, finance and pitch papers in one secure folder.', icon: 'FolderLock', asset: 'dataroom' },
      { title: 'Invite your CA, CS or HR', text: 'Each of them gets their own space to upload the papers they look after.', icon: 'UserPlus', asset: 'teamInvite' },
      { title: 'Document review', text: 'VerifyStartup reviews your filings, share records and tax papers.', note: 'Platform + Due diligence plan', icon: 'ScanSearch', asset: 'review' },
      { title: 'Verified badge', text: 'VerifyStartup reviews your company papers and adds a Verified badge to your profile, so investors see at a glance that your papers are in order.', note: 'Platform + Due diligence plan', icon: 'BadgeCheck', asset: 'verified' },
      { title: 'Due date reminders', text: 'Get reminders before GST, TDS and company filings are due.', icon: 'AlarmClock', asset: 'reminders' },
      { title: 'Safe data sharing', text: 'Share papers with one secure link and stop access whenever you want.', icon: 'Link2', asset: 'share' },
      { title: 'Digital cap table', text: 'Keep track of who owns how many shares, and update it every time you raise money or give ESOPs.', icon: 'PieChart', asset: 'captable' },
      { title: 'Chat with investors', text: 'Keep questions, answers and files for each deal in one chat.', icon: 'MessagesSquare', asset: 'chat' },
      { title: 'Easy deal closing', text: 'When the investor approves the deal, your share records update on their own.', icon: 'Stamp', asset: 'closing' },
    ] satisfies Card[],
  },
}

/* ------------------------------------------------------------------ */
/* Investor page                                                       */
/* ------------------------------------------------------------------ */

export const investors = {
  hero: {
    title: 'All your startups, already checked.',
    subtitle: 'Manage the startups you back and find new ones that VerifyStartup has already reviewed. Investor accounts are free.',
    checks: ['Free for investors', 'Documents reviewed by VerifyStartup', 'Every deal in one place'],
  },
  problem: {
    title: 'Where investor time goes',
    subtitle: 'A lot of your time goes into checking papers and chasing updates.',
    cards: [
      { title: 'Hard to trust startups.', text: "Every startup says its papers are in order, but you can't be sure until you check.", asset: 'unreviewed' },
      { title: 'Checking takes days.', text: 'You read every document and filing yourself before you can take the first call.', asset: 'slow' },
      { title: 'Deals are everywhere.', text: 'Your deals sit across email, WhatsApp and Excel, with no single view.', asset: 'chats' },
      { title: "Numbers don't match at closing.", text: "The shares, price and papers at closing often don't match the share records.", asset: 'scattered' },
      { title: 'No updates after investing.', text: 'After you invest, you keep chasing founders for filings and updates.', asset: 'stale' },
    ] satisfies Card[],
  },
  solution: {
    title: 'Checked startups and every deal in one place',
    subtitle: 'All of it is free for investors.',
    cards: [
      { title: 'Startups reviewed by VerifyStartup.', text: "Every startup's filings and share records are reviewed by VerifyStartup before you see them.", asset: 'checked' },
      { title: 'Papers ready to open.', text: "Open a startup's papers with the founder's permission, without chasing anyone.", asset: 'dataroom' },
      { title: 'One place for every deal.', text: 'Track each deal from the first conversation to the final investment.', asset: 'deal' },
      { title: 'Approve to close.', text: 'You approve the closing details, and the share records update on their own.', asset: 'verified' },
      { title: 'Filing status for every startup.', text: 'See which startups are late on filings and remind them in one click.', asset: 'portfolio' },
      { title: 'Chat with founders.', text: 'Questions, files and deal terms stay in one thread for each deal.', asset: 'chat' },
    ] satisfies Card[],
  },
  features: {
    title: 'Your free investor account',
    subtitle: 'Find startups and manage the ones you back without spreadsheets.',
    cards: [
      { title: 'Manage your startups', text: 'See every startup connected to you, whether you added it or VerifyStartup did.', icon: 'LayoutGrid', asset: 'myStartups' },
      { title: 'Invite founders', text: 'Send your founders a request to join VerifyStartup in a few clicks.', icon: 'Send', asset: 'inviteFounder' },
      { title: 'Verified startups', text: 'Find startups whose documents VerifyStartup has already reviewed and verified.', icon: 'BadgeCheck', asset: 'checked' },
      { title: 'Track deals', text: 'Add notes to each deal and download your list as a spreadsheet.', icon: 'GitCommitHorizontal', asset: 'dealList' },
      { title: 'Approve to close', text: 'Approve a deal once, and the share records update by themselves.', icon: 'Stamp', asset: 'closing' },
      { title: 'Filing status', text: "See every startup's filing status and send reminders in one click.", icon: 'AlarmClock', asset: 'portfolio' },
      { title: 'One dashboard', text: 'Money invested, startups, invites and deals on one screen.', icon: 'Gauge', asset: 'dashboard' },
      { title: 'Chat with founders', text: 'Talk to founders, share files and see deal terms in one place.', icon: 'MessagesSquare', asset: 'chat' },
      { title: 'Team access', text: 'Give your partners, fund managers and analysts the right level of access.', icon: 'Users', asset: 'teamAccess' },
    ] satisfies Card[],
  },
}

/* ------------------------------------------------------------------ */
/* Readiness check questions                                           */
/* ------------------------------------------------------------------ */

export interface Question {
  id: string
  area: 'Company' | 'Tax' | 'Shares' | 'Sharing'
  q: string
  help: string
  fix: string
}

export const questions: Question[] = [
  { id: 'papers', area: 'Company', q: 'Are your incorporation papers, MoA and AoA in one folder you can share today?', help: 'Certificate of incorporation, MoA, AoA, PAN and TAN.', fix: 'Gather your company papers into one folder, sorted the way investors expect.' },
  { id: 'roc', area: 'Company', q: 'Were your last annual company filings (AOC-4 and MGT-7) made on time?', help: 'Filed with the Registrar of Companies every year.', fix: 'Late ROC filings bring fines. Get them filed and keep the receipts.' },
  { id: 'gst', area: 'Tax', q: 'Have all GST returns for the last 12 months been filed on time?', help: 'GSTR-1 and GSTR-3B, if you are registered for GST.', fix: 'Missed GST returns are among the first things investors ask about. Catch up and set reminders.' },
  { id: 'tds', area: 'Tax', q: 'Is the TDS you deducted deposited and its returns filed every quarter?', help: 'Deducted but not deposited TDS is a common red flag.', fix: 'Reconcile deducted vs deposited TDS and file any pending quarterly returns.' },
  { id: 'books', area: 'Tax', q: 'Do your books match your GST and income tax filings?', help: 'Investors reconcile what you report with what you filed.', fix: 'Ask your CA to reconcile books with GST and tax filings before diligence starts.' },
  { id: 'captable', area: 'Shares', q: 'Does your cap table match the share records filed with the government?', help: 'Allotments, transfers and ESOPs should tell the same story everywhere.', fix: 'Line up your cap table with filed allotments and transfers. A CS can check this.' },
  { id: 'resolutions', area: 'Shares', q: 'Is there a board resolution for every share allotment and ESOP grant?', help: 'Shares without a matching resolution raise questions at closing.', fix: 'Find or pass the missing resolutions and file the related forms.' },
  { id: 'reviewed', area: 'Shares', q: 'Have your papers been independently reviewed in the last 12 months?', help: 'Investors look for papers someone outside the company has checked.', fix: 'Get your documents reviewed by VerifyStartup. That is what the Verified badge stands for.' },
  { id: 'sharing', area: 'Sharing', q: 'Can you share papers with an investor and see who opened each file?', help: 'Email attachments and zip files can be forwarded to anyone.', fix: 'Share through a secure link you can track and switch off any time.' },
  { id: 'chat', area: 'Sharing', q: 'Are investor questions and your answers kept in one place?', help: 'Not split across email threads and WhatsApp.', fix: 'Keep one thread per deal so answers and files stay together.' },
]

/* ------------------------------------------------------------------ */
/* Derived blocks for the section components                           */
/* ------------------------------------------------------------------ */

const tagFor = (a?: Audience) => (a === 'Both' ? ['Startups', 'Investors'] : a === 'Founders' ? ['Startups'] : a ? [a] : [])

export const toRows = (cards: Card[]) => cards.map((c) => ({ title: c.title, text: c.text, tags: tagFor(c.for), asset: c.asset }))

export const toRail = (cards: Card[]) =>
  cards.map((c) => ({
    label: c.for === 'Both' ? 'For both sides' : c.for === 'Investors' ? 'For investors' : 'For startups',
    meta: undefined as string | undefined,
    title: c.title,
    text: c.text,
    asset: c.asset,
  }))

export const homeRows = toRows(home.problem.cards)
export const homeRail = toRail(home.solution.cards)
export const homeRailTabs = [
  { key: 'startups', label: 'For startups', ...home.solution.startups, cards: toRail(home.solution.cards.filter((c) => c.for !== 'Investors')) },
  { key: 'investors', label: 'For investors', ...home.solution.investors, cards: toRail(home.solution.cards.filter((c) => c.for === 'Investors')) },
]

export const audiences = [
  {
    tab: 'Investors',
    photo: 'aud-investors',
    alt: 'An investor listening in a meeting',
    name: 'Investors',
    sub: 'Find, track and manage startups without spreadsheets',
    stat: '₹0',
    statLabel: 'for investor accounts',
    statement: 'Start with startups VerifyStartup has already reviewed, and keep every deal, filing status and update in one place.',
    link: { label: CTA.investorFree, to: ROUTES.login },
  },
  {
    tab: 'Startups',
    photo: 'aud-founders',
    alt: 'Two co-founders talking at a whiteboard',
    name: 'Startups',
    sub: 'Papers checked, sorted and ready for investors',
    stat: '10 min',
    statLabel: 'free readiness score',
    statement: 'Upload your papers once, let VerifyStartup review them, and walk into investor calls with a Verified badge on your profile.',
    link: { label: 'Startup features', to: ROUTES.founders },
  },
  {
    tab: 'CAs and CSs',
    photo: 'aud-ca',
    alt: 'A company secretary sorting files at her desk',
    name: 'CAs, CSs and HR leads',
    sub: 'Invited by the founder, with their own space',
    stat: '4',
    statLabel: 'sections: company, tax, finance, pitch',
    statement: 'Upload the papers you look after straight into your client\u2019s data room, so nobody forwards files over WhatsApp again.',
    link: { label: 'Startup features', to: ROUTES.founders },
  },
]
