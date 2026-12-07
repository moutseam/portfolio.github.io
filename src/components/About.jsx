import { profile, skills, projects, services } from '../data.js';
import photo from '../assets/about.png';
import CodeCard from './CodeCard.jsx';

export default function About() {
  return (
    <section className="section container" id="about">
      <div className="about">
        <div className="about-visual reveal">
          <div className="photo-frame">
            <img src={photo} alt={`${profile.name} in a suit`} width="480" height="450" loading="lazy" />
          </div>
          <CodeCard />
        </div>

        <div className="about-text reveal">
          <p className="eyebrow">About me</p>
          <h2>I turn ideas into clean, fast websites.</h2>
          <p>
            I'm a frontend developer from Phnom Penh who loves building interfaces that are simple to use and
            pleasant to look at. I work with React and JavaScript, and I care about the details: responsive
            layouts, smooth interactions and pages that load quickly.
          </p>
          <p>
            Besides code, I also enjoy design, photography and creating content — so I can help with the whole
            picture, not just the build.
          </p>

          <ul className="stats">
            <li><strong>{projects.length}+</strong><span>Projects</span></li>
            <li><strong>{services.length}</strong><span>Services</span></li>
            <li><strong>KH</strong><span>Phnom Penh</span></li>
          </ul>

          <ul className="skills" aria-label="Skills">
            {skills.map(({ name, Icon, color }) => (
              <li key={name} tabIndex={0} style={{ '--brand': color }}>
                <span className="skill-icon"><Icon aria-hidden="true" /></span>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
