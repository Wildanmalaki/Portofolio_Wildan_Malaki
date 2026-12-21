import { skills } from '../data/skills.js'
import { profile } from '../data/profile.js'

function About() {
  return (
    <section
      className="about"
      id="tentang"
      tabIndex="-1"
      aria-labelledby="about-title"
    >
      <h2 className="visually-hidden" id="about-title">
        Tentang
      </h2>
      <div className="about__layout">
        <img
          className="about__portrait"
          src="/foto/foto-tentang.webp"
          alt="Wildan Malaki mengenakan seragam hitam"
          width="463"
          height="600"
          loading="lazy"
        />
        <div className="about__content">
          <p className="about__statement">{profile.statement}</p>
          <div className="about__skills">
            {/* Judul dan uraian setiap keahlian berasal dari data skills. */}
            {skills.map((skill) => (
              <article className="about__skill" key={skill.title}>
                <h3 className="about__skill-title">{skill.title}</h3>
                <p className="about__skill-text">{skill.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
