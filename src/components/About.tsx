const skills = [
  { label: 'HTML', icon: '5' },
  { label: 'CSS', icon: '3' },
  { label: 'JavaScript', icon: 'JS' },
  { label: 'TypeScript', icon: 'TS' },
  { label: 'React', icon: 'R' },
  { label: 'Node.js', icon: 'JS' },
  { label: 'Python', icon: 'PY' },
  { label: 'Java', icon: 'J' },
  { label: 'SQL', icon: 'DB' },
  { label: 'Git', icon: 'G' },
]

export function About() {
  return (
    <section className="about-section section-shell" id="about">
      <h2 className="section-title reveal-target">About</h2>
      <div className="about-layout">
        <div className="about-copy reveal-target">
          <svg className="profile-line" viewBox="0 0 260 260" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="profile-gradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#4ca4ef" />
                <stop offset="100%" stopColor="#ff4d67" />
              </linearGradient>
            </defs>
            <path d="M130 32c38 0 58 25 58 64s-20 66-58 66-58-27-58-66 20-64 58-64Z" />
            <path d="M74 154c-27 14-42 20-48 36-5 13-5 28-3 42 27 17 64 25 107 25s80-8 107-25c2-14 2-29-3-42-6-16-21-22-48-36" />
          </svg>
          <p>
            I&apos;m a junior software developer from Finland. I studied ICT and worked on Levoro, a vehicle transport platform. I worked on how customers book a car transfer and how drivers and office staff follow the same order.
          </p>
          <p>
            I like working on both sides of a web app. A return trip, for example, starts with a checkbox but changes the booking form and the price. I use React and TypeScript on the frontend, Java and Python on the backend, and Python for automation.
          </p>
        </div>

        <div className="skill-card-grid reveal-target" aria-label="Technical skills">
          {skills.map((skill) => (
            <article className="tech-card" key={skill.label}>
              <strong aria-hidden="true">{skill.icon}</strong>
              <span>{skill.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
