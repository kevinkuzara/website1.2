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
  { label: 'The illusion', href: '#illusion' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'MLE arc', href: '#arc' },
  { label: 'Team', href: '#team' },
]


// "Looks like" against "actually is", verbatim in substance from the services page ("The efficiency illusion.").
export const looksLike = ['A tight sprint board.', 'Fast standups.', 'All-green status reports.']
export const actuallyIs = ['Heroics standing in for process,', 'one absence away from stalling out.']

export const pillars = [
  { letter: 'V', word: 'Visibility' },
  { letter: 'T', word: 'Transparency' },
  { letter: 'C', word: 'Communication' },
  { letter: 'C', word: 'Collaboration' },
]

export const capabilities = [
  {
    title: 'Agile & product operations',
    line: 'Strategy and delivery, finally pulling the same way.',
  },
  {
    title: 'Team & executive coaching',
    line: 'Coaching from contributors to executives.',
  },
  {
    title: 'Trainings & workshops',
    line: 'Scrum, Kanban and Lean, on your real backlog.',
  },
  {
    title: 'Communication change agent',
    line: 'What leaders say, matched to what teams feel.',
  },
  {
    title: 'Individual contributor placement',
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
