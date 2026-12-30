import { Words } from './Words'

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
          <p><Words>
            I’m Umut, a full-stack developer and entrepreneur based in Finland. I graduated from Metropolia University of Applied Sciences with a Bachelor of Engineering in ICT, specialising in Software Engineering. Over the past few years, I’ve worked in software development across healthcare, logistics and e-commerce, both as part of a team and independently.
          </Words></p>
          <p><Words>
            I enjoy working across the entire development process, from designing databases and building APIs to creating user interfaces and automating everyday tasks. My background in entrepreneurship and sales has also shaped the way I approach software development. I naturally find myself thinking about how people will use what I build and what value it brings to the business.
          </Words></p>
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
