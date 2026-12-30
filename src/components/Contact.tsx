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
  { label: 'Status', value: 'Open to junior developer roles' },
]

export function Contact() {
  return (
    <section className="contact-section section-shell" id="contact">
      <SectionHeading
        title="Contact"
        text="I&apos;m looking for a junior developer role in Finland. You can reach me on LinkedIn."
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
            My GitHub profile has the source code for the projects here, along with smaller apps and coursework.
          </p>
          <a className="button" href="https://github.com/umuttig37" target="_blank" rel="noreferrer">
            Open GitHub profile
          </a>
        </div>
      </div>
    </section>
  )
}
