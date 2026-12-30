export type Project = {
  title: string
  type: string
  image: string
  alt: string
  summary: string
  tech: string[]
  repo?: string
  live: string
  customerDemo?: string
  calculator?: string
}

export const projects: Project[] = [
  {
    title: 'UmutConnect',
    type: 'Social media app',
    image: 'umutconnect',
    alt: 'Home feed with a post composer, trending topics and suggested profiles',
    summary: 'I built UmutConnect to try out a social feed in React. You can follow people, reply to posts and chat in your inbox. Posts and settings stay in your browser.',
    tech: ['React', 'TypeScript', 'Vite', 'Local storage'],
    repo: 'UmutConnect',
    live: `${import.meta.env.BASE_URL}demos/umutconnect/index.html`,
  },
  {
    title: 'KajoChat',
    type: 'Messaging app',
    image: 'kajochat',
    alt: 'KajoChat inbox with a conversation open beside the message list',
    summary: 'I wanted to be able to switch chats halfway through a reply without losing it. KajoChat keeps a separate draft for each conversation and each demo user.',
    tech: ['React', 'TypeScript', 'IndexedDB'],
    repo: 'KajoChat',
    live: `${import.meta.env.BASE_URL}demos/kajochat/index.html`,
  },
  {
    title: 'IT Support Portal',
    type: 'Ticket & asset management',
    image: 'it-support',
    alt: 'IT support queue with ticket priorities, assigned devices and case details',
    summary: 'When someone reports a laptop problem, the support team can see which device they use and what’s already been tried. Refreshing the demo restores the sample tickets.',
    live: `${import.meta.env.BASE_URL}demos/it-support/index.html`,
    repo: 'IT-support-ticket-and-asset-management-system',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS'],
  },
  {
    title: 'Levoro',
    type: 'Vehicle transport · Case study',
    image: 'levoro',
    alt: 'Levoro order dashboard showing fictional transport orders',
    summary: 'As product owner and developer, I worked on transport pricing, the booking flow and the tools drivers and admins use to manage orders. Book a demo transport, change its status in the admin view and see the update in your orders. Demo orders stay in this browser.',
    live: `${import.meta.env.BASE_URL}demos/levoro/index.html`,
    customerDemo: `${import.meta.env.BASE_URL}demos/levoro/customer.html`,
    calculator: `${import.meta.env.BASE_URL}demos/levoro/calculator.html`,
    tech: ['Python', 'Flask', 'Jinja2', 'SQL'],
  },
  {
    title: 'Suomen Paperitukku',
    type: 'Product catalogue',
    image: 'paperitukku',
    alt: 'Suomen Paperitukku storefront with product search and delivery options',
    summary: 'A Finnish catalogue for businesses ordering paper and hygiene supplies. Customers can browse by category, search for products and send an order enquiry.',
    tech: ['React', 'TypeScript', 'Vite'],
    repo: 'SaniteettiSivu',
    live: 'https://suomenpaperitukku.fi/',
  },
]
