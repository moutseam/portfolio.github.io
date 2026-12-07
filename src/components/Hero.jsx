import { BiDownload, BiCodeAlt } from 'react-icons/bi';
import { useState } from 'react';
import { profile, socials, skills } from '../data.js';
import { useTyping } from '../hooks.js';
import AsciiBackground from './AsciiBackground.jsx';
import portrait from '../assets/portrait-cutout.png';

const orbit = skills.filter((s) => s.orbit);

export default function Hero() {
  const role = useTyping(profile.roles);
  const [showTech, setShowTech] = useState(false); // tap to show on phones

  return (
    <section className="hero container" id="home">
      <AsciiBackground />
      <div className="hero-text reveal">
        <p className="badge"><span className="dot" />Available for new projects</p>
        <h1>
          Hi, I'm {profile.name}.<br />
          I'm a <span className="typed">{role}</span>
          <span className="caret" aria-hidden="true" />
        </h1>
        <p className="sr-only">{profile.roles.join(', ')}</p>
        <p className="lead">
          I build responsive, modern websites and apps that look great on every screen — based in {profile.location}.
        </p>

        <div className="actions">
          <a href="#portfolio" className="btn">View my work</a>
          <a href={profile.cv} download className="btn btn-ghost">
            <BiDownload aria-hidden="true" /> Download CV
          </a>
        </div>

        <ul className="socials" aria-label="Social media">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`hero-img reveal${showTech ? ' show-tech' : ''}`}
        onClick={() => setShowTech((s) => !s)}
      >
        <div className="glow" aria-hidden="true" />
        <div className="ring" aria-hidden="true" />
        <div className="disc" aria-hidden="true" />
        <div className="cut">
          <img src={portrait} alt={`Portrait of ${profile.name}`} width="705" height="760" />
        </div>

        <div className="chip" aria-hidden="true">
          <span className="chip-icon"><BiCodeAlt /></span>
          <span><strong>{profile.roles[0]}</strong><small>{profile.location}</small></span>
        </div>

        <ul className="orbit" aria-label="Technologies I use">
          {orbit.map(({ name, Icon, color }, i) => {
            // spread the logos evenly around the circle, leaving the top free for the head
            const a = ((i + 0.5) / orbit.length) * 2 * Math.PI - Math.PI / 2;
            return (
              <li
                key={name}
                title={name}
                style={{
                  left: `${50 + 49 * Math.cos(a)}%`,
                  top: `${50 + 49 * Math.sin(a)}%`,
                  color,
                  transitionDelay: `${i * 60}ms`,
                }}
              >
                <Icon aria-hidden="true" />
                <span className="sr-only">{name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
