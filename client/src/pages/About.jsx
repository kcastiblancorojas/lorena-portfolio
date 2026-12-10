import profile from '../assets/profile.jpg'
import PageHeader from '../components/PageHeader.jsx'

// Matches the Technical Skills section of the resume
const skills = [
  'HTML / CSS',
  'JavaScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'C#',
  'SQL',
  'Git / GitHub',
  'Canva',
  'Photoshop',
]

export default function About() {
  return (
    <section className="page">
      <PageHeader file="01" title="About me" />

      <div className="about">
        {/* Polaroid-style photo taped to the page */}
        <figure className="polaroid">
          <span className="tape" aria-hidden="true" />
          <img src={profile} alt="Lorena, head and shoulders" width="320" height="320" loading="lazy" />
          <figcaption>that's me!</figcaption>
        </figure>

        <div className="about-text">
          {/* Legal name, typed like a form field */}
          <p className="legal-name">
            <span className="field-label">LEGAL NAME</span>
            Karen Lorena Castiblanco Rojas
          </p>

          <div className="lined-paper">
            <p>
              I'm Lorena. I love people, and I think you can learn something from
              pretty much everyone you meet. Hearing someone's story or finding
              out how things work in another culture is one of my favourite
              things.
            </p>
            <p>
              When I'm not studying, I'm usually dancing to music, watching a
              movie, doing yoga or out for a walk. I'm also into art, and I enjoy
              networking because every new connection teaches me something.
            </p>
            {/* Added in a separate branch to demonstrate CI/CD (Assignment 4, Part IV) */}
            <p>
              Outside of class, I help my dad's truck-parts business in Colombia
              with its online catalog, Excel tools and Instagram, which is where I
              learned how much good software can help a small business.
            </p>
          </div>

          <h2 className="section-label">SKILLS /</h2>
          <ul className="tags">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>

          {/* Resume PDF lives in /public, so Vite serves it from the site root */}
          <p>
            <a href="/Resume.pdf" className="btn" target="_blank" rel="noopener noreferrer">
              View my resume (PDF)
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
