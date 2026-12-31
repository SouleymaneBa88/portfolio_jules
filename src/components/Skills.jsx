import { skills } from '../data/skills'
import './Skills.css'

function Skills() {
  return (
    <section id="competences" className="skills">
      <p className="section-label">Compétences</p>
      <h2 className="skills-title">Ce que j’utilise</h2>

      <div className="skills-list">
        {skills.map((skill) => (
          <div key={skill.name} className="skill">
            <h3>{skill.name}</h3>
            <p>{skill.text}</p>
            <ul>
              {skill.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
