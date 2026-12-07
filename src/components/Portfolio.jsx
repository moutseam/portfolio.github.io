import { useState } from 'react';
import { BiRightArrowAlt } from 'react-icons/bi';
import { projects } from '../data.js';

const FILTERS = ['All', 'Web', 'App', 'Design'];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="section container" id="portfolio">
      <div className="section-head reveal">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2>Portfolio</h2>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`filter${filter === f ? ' active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid projects">
        {shown.map((p) => (
          <article className="project reveal visible" key={p.title}>
            <div className="window-bar" aria-hidden="true">
              <span className="dots"><i /><i /><i /></span>
              <span className="url">{p.title.toLowerCase().replace(/\s+/g, '-')}.app</span>
            </div>
            <div className="thumb">
              <img src={p.image} alt={`${p.title} preview`} width="640" height="426" loading="lazy" />
            </div>
            <div className="project-body">
              <p className="tag">{p.category}</p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="links">
                <a href={p.demo}>Live demo <BiRightArrowAlt aria-hidden="true" /></a>
                <a href={p.code} className="muted">Code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
