import { SectionHeading } from './SectionHeading'

type ContactItem = {
  label: string
  value: string
  href?: string
}

const contactLinks: ContactItem[] = [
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
        text="Have a project in mind or a role on your team? Send me a message on LinkedIn."
      />
      <div className="contact-layout">
        <div className="contact-links reveal-target" aria-label="Contact links">
          {contactLinks.map((link) => (
            link.href ? (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </a>
            ) : (
              <div className="contact-info-card" key={link.label}>
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </div>
            )
          ))}
        </div>
        <div className="contact-note reveal-target">
          <span>GitHub</span>
          <h3>Curious about the code?</h3>
          <p>
            You can find the source code for my public projects on GitHub, including KajoChat and the IT Support Portal.
          </p>
          <a className="button" href="https://github.com/umuttig37" target="_blank" rel="noreferrer">
            Open GitHub profile
          </a>
        </div>
      </div>
    </section>
  )
}
