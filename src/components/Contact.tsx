import { SectionHeading } from './SectionHeading'
import { Words } from './Words'

type ContactItem = {
  label: string
  value: string
  href?: string
}

const contactLinks: ContactItem[] = [
  { label: 'Phone', value: '+358 44 978 2446', href: 'tel:+358449782446' },
  { label: 'Email', value: 'umut.uygur30@gmail.com', href: 'mailto:umut.uygur30@gmail.com' },
  { label: 'GitHub', value: 'github.com/umuttig37', href: 'https://github.com/umuttig37' },
  { label: 'LinkedIn', value: 'Umut Efe Uygur', href: 'https://www.linkedin.com/in/umut-uygur-12471725a' },
  { label: 'Location', value: 'Finland' },
  { label: 'Status', value: 'Open to software engineering roles' },
]

export function Contact() {
  return (
    <section className="contact-section section-shell" id="contact">
      <SectionHeading
        title="Contact"
        text="Have a project in mind or a role on your team? Call me, email me or send me a message on LinkedIn."
      />
      <div className="contact-layout">
        <div className="contact-links" aria-label="Contact links">
          {contactLinks.map((link) => (
            link.href ? (
              <a className="reveal-target" key={link.label} href={link.href}
                target={link.href.startsWith('https://') ? '_blank' : undefined} rel="noreferrer">
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </a>
            ) : (
              <div className="contact-info-card reveal-target" key={link.label}>
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </div>
            )
          ))}
        </div>
        <div className="contact-note reveal-target">
          <span>GitHub</span>
          <h3><Words>Curious about the code?</Words></h3>
          <p><Words>You can explore my public projects on GitHub. Commercial projects are kept private for security and confidentiality reasons, but I’m happy to discuss their architecture and technical implementation.</Words></p>
          <a className="button" href="https://github.com/umuttig37" target="_blank" rel="noreferrer">
            <span>Open GitHub profile</span>
          </a>
        </div>
      </div>
    </section>
  )
}
