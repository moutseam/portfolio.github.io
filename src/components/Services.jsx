import { services } from '../data.js';

export default function Services() {
  return (
    <section className="section container" id="services">
      <div className="section-head reveal">
        <div>
          <p className="eyebrow">What I do</p>
          <h2>Services</h2>
        </div>
      </div>

      <div className="grid">
        {services.map(({ title, text, Icon }) => (
          <article className="card reveal" key={title}>
            <span className="icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
