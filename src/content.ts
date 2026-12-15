// All site copy, taken from vtcsquared.com (home, services, about, contact).
// Nothing here is invented: no clients, quotes or figures beyond what VTC² publishes.

export const contact = {
  email: 'info@vtcsquared.com',
  phone: '(804) 629-1091',
  phoneHref: 'tel:+18046291091',
  place: 'Richmond, VA',
  linkedin: 'https://www.linkedin.com/company/vtcsquared/',
  instagram: 'https://www.instagram.com/vtcsquared/',
}

export const bookHref = `mailto:${contact.email}?subject=Meet%20%26%20greet`

export const nav = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'How we work', href: '#process' },
  { label: 'MLE arc', href: '#arc' },
  { label: 'Team', href: '#team' },
]

export const pillars = [
  { letter: 'V', name: 'Visibility', tone: 'pink' },
  { letter: 'T', name: 'Transparency', tone: 'lime' },
  { letter: 'C²', name: 'Communication and collaboration', tone: 'ink' },
] as const

// The hero board: VTC²'s own four stages, with work items taken from how they describe each stage.
// It is an example engagement, not a client: no names of clients, no metrics.
export const board = [
  {
    stage: 'Discovery',
    cards: [{ id: 'VTC-01', title: 'Map goals and roadblocks', who: 'Chip' }],
  },
  {
    stage: 'Visibility',
    cards: [
      { id: 'VTC-02', title: 'Trace how work really flows', who: 'Kevin' },
      { id: 'VTC-03', title: 'Surface hidden dependencies', who: 'Blake', now: true },
    ],
  },
  {
    stage: 'Execution',
    cards: [{ id: 'VTC-04', title: 'Coach the delivery team in the sprint', who: 'Blake' }],
  },
  {
    stage: 'Sustainability',
    cards: [{ id: 'VTC-05', title: 'Set up feedback loops that outlast us', who: 'Chip' }],
  },
]

// "Looks like" against "actually is", from the services page.
export const looksLike = ['Fast standups', 'All-green status reports', 'A lean org chart']
export const actuallyIs = [
  'Heroics standing in for process',
  'One absence stalls the system',
  'Fragile, not efficient',
]

export const capabilities = [
  {
    title: 'Agile & product operations',
    line: 'Strategy and delivery, finally pulling the same way.',
  },
  {
    title: 'Team & executive coaching',
    line: 'Hands-on coaching from contributors to executives.',
  },
  {
    title: 'Trainings & workshops',
    line: 'Scrum, Kanban and Lean, run on your real backlog.',
  },
  {
    title: 'Communication change agent',
    line: 'Closing the gap between what leaders say and teams feel.',
  },
  {
    title: 'Delivery talent placement',
    line: 'Vetted Scrum Masters, Product Owners and delivery leads.',
  },
  {
    title: 'Small business accelerator',
    line: 'Franchise-ready playbooks, without enterprise overhead.',
  },
]

export const stages = [
  {
    id: 'discovery',
    name: 'Discovery',
    line: 'We size up your team dynamics, goals and roadblocks, and agree where to start.',
  },
  {
    id: 'visibility',
    name: 'Visibility',
    line: 'A diagnostic and roadmap that surface dependencies and real capacity.',
  },
  {
    id: 'execution',
    name: 'Execution',
    line: 'Embedded coaching and hands-on workshops with leaders and delivery teams.',
  },
  {
    id: 'sustainability',
    name: 'Sustainability',
    line: 'Feedback loops and leadership habits that keep improving after we leave.',
  },
]

export const arc = [
  { name: 'Discovery & alignment', line: 'Find the root causes of friction, not just the symptoms.' },
  { name: 'Behavioral architecture', line: 'Coaching tuned to where each leader stands today.' },
  { name: 'Cultivating autonomy', line: 'A team that handles complexity long after we step back.' },
]

export const team = [
  {
    name: 'Chip Loving',
    role: 'Organizational change consultant',
    line: 'Iterative, incremental value delivery. Soccer dad, future island consultant.',
  },
  {
    name: 'Blake Ketterl',
    role: 'Organizational delivery coach',
    line: 'Turns complexity into simplicity. Amateur chef and mixologist.',
  },
  {
    name: 'Kevin Kuzara',
    role: 'Product professional',
    line: 'People first: user needs before solutions. Also known as Doppler Kevin.',
  },
]

export const figures = [
  { value: '40+', label: 'years of collective coaching' },
  { value: '200+', label: 'training sessions led' },
]
