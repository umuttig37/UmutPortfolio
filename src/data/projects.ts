export type Project = {
  title: string
  type: string
  image: string
  alt: string
  summary: string
  decision: { title: string; text: string }
  tech: string[]
  repo: string | null
  repoDescription?: string
  live: string
  customerDemo?: string
  calculator?: string
}

export const projects: Project[] = [
  {
    title: 'Levoro',
    repo: null,
    repoDescription: 'Levoro was a commercial vehicle transport platform. Although the service is no longer in operation, the source code remains confidential. But I’m happy to walk you through the architecture, implementation and key technical decisions.',
    decision: {
      title: 'What changes on a return trip?',
      text: 'A customer can send one car out and have another brought back. I worked on keeping both legs in one booking while handling a different vehicle, a discounted return price and a second pickup time.',
    },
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
    decision: {
      title: 'Why an enquiry instead of checkout?',
      text: 'A business buying supplies may need to confirm quantities and delivery before placing an order. The catalogue lets buyers find the product and contact the supplier without committing to a purchase.',
    },
    type: 'Product catalogue',
    image: 'paperitukku',
    alt: 'Suomen Paperitukku storefront with product search and delivery options',
    summary: 'A Finnish catalogue for businesses ordering paper and hygiene supplies. Customers can browse by category, search for products and send an order enquiry.',
    tech: ['React', 'TypeScript', 'Vite'],
    repo: null,
    live: 'https://suomenpaperitukku.fi/',
  },
  {
    title: 'Vybe',
    decision: {
      title: 'Why keep posts in the browser?',
      text: 'I wanted visitors to be able to publish a post without creating an account. Local storage keeps it there after a refresh, but nobody else sees it. The trade-off is that posts don’t follow you to another device.',
    },
    type: 'Social media app',
    image: 'vybe',
    alt: 'Home feed with a post composer, trending topics and suggested profiles',
    summary: 'Vybe is a social app I built with React and TypeScript. You can follow people, reply to posts and chat in your inbox. Posts and settings stay in your browser.',
    tech: ['React', 'TypeScript', 'Vite', 'Local storage'],
    repo: 'Vybe',
    live: `${import.meta.env.BASE_URL}demos/vybe/index.html`,
  },
  {
    title: 'KajoChat',
    decision: {
      title: 'How do drafts stay private to each user?',
      text: 'A conversation ID alone isn’t enough. Two people can have the same chat open and be writing different replies. KajoChat looks up drafts in IndexedDB by both user and conversation, so switching accounts brings back the right reply.',
    },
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
    decision: {
      title: 'Why link a ticket to a device?',
      text: 'Someone with a laptop and a spare can report a problem with either one. Linking the affected device directly to the ticket gives the next technician the asset ID alongside the notes, without asking the employee to repeat the details.',
    },
    type: 'Ticket & asset management',
    image: 'it-support',
    alt: 'IT support queue with ticket priorities, assigned devices and case details',
    summary: 'When someone reports a laptop problem, the support team can see which device they use and what’s already been tried. Refreshing the demo restores the sample tickets.',
    live: `${import.meta.env.BASE_URL}demos/it-support/index.html`,
    repo: 'IT-support-ticket-and-asset-management-system',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS'],
  },
]
