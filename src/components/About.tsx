const skills = [
  { label: 'HTML', icon: 'html5' },
  { label: 'JavaScript', icon: 'javascript' },
  { label: 'TypeScript', icon: 'typescript' },
  { label: 'React', icon: 'react' },
  { label: 'CSS', icon: 'css3' },
  { label: 'Node.js', icon: 'nodejs' },
  { label: 'Python', icon: 'python' },
  { label: 'SQL', icon: 'azuresqldatabase' },
  { label: 'Java', icon: 'java' },
  { label: 'Git', icon: 'git' },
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
            I&apos;m a full-stack developer and entrepreneur based in Finland. At Levoro, I worked as product owner and developer on a vehicle transport platform. I helped shape how customers book a transfer and how drivers and dispatchers manage each order.
          </p>
          <p>
            One part I worked on was return trips. For the customer, it starts with a single checkbox. Behind it are a second vehicle, a discounted fare and a schedule that has to work in both directions. I build interfaces with React and TypeScript, write backend services in Java and Python, and automate repetitive work.
          </p>
        </div>

        <div className="skill-card-grid reveal-target" aria-label="Technical skills">
          {skills.map((skill) => (
            <article className="tech-card" key={skill.label}>
              <img src={`${import.meta.env.BASE_URL}skills/${skill.icon}.svg`} alt="" width="58" height="58" />
              <span>{skill.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
