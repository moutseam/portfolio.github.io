import { useEffect, useRef, useState } from 'react';
import { profile, skills } from '../data.js';

// The code shown in the editor, as lines of [text, colour-class] pieces.
function buildLines() {
  // the three shortest-named of your first five skills, so the line fits the card
  const top = skills.slice(0, 5).map((s) => s.name).sort((a, b) => a.length - b.length).slice(0, 3)
    .map((n) => `'${n}'`).join(', ');
  return [
    [['const ', 'kw'], ['developer', 'var'], [' = {', 'p']],
    [['  name', 'key'], [': ', 'p'], [`'${profile.name}'`, 'str'], [',', 'p']],
    [['  role', 'key'], [': ', 'p'], [`'${profile.roles[0]}'`, 'str'], [',', 'p']],
    [['  location', 'key'], [': ', 'p'], [`'${profile.location}'`, 'str'], [',', 'p']],
    [['  stack', 'key'], [': [', 'p'], [top, 'str'], ['],', 'p']],
    [['  available', 'key'], [': ', 'p'], ['true', 'bool'], [',', 'p']],
    [['};', 'p']],
    [['', 'p']],
    [['developer', 'var'], ['.', 'p'], ['build', 'fn'], ['(', 'p'], ["'your next idea'", 'str'], [');', 'p']],
  ];
}

const LINES = buildLines();
const TOTAL = LINES.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0) + 1, 0);

/** An editor window that types out a short profile when it scrolls into view. */
export default function CodeCard() {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setCount(TOTAL);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || count >= TOTAL) return;
    const t = setTimeout(() => setCount((c) => Math.min(TOTAL, c + 2)), 22);
    return () => clearTimeout(t);
  }, [started, count]);

  // Cut the code at `count` characters and find the line the caret sits on.
  const done = count >= TOTAL;
  let left = count;
  let caretLine = -1;
  const shown = LINES.map((line, i) => {
    const parts = [];
    for (const [text, cls] of line) {
      if (left <= 0) break;
      const t = text.slice(0, left);
      left -= t.length;
      parts.push([t, cls]);
    }
    if (caretLine < 0 && (left <= 0 || i === LINES.length - 1)) caretLine = i;
    left -= 1; // the newline
    return parts;
  });

  return (
    <figure className="code-card" ref={ref}>
      <div className="code-bar" aria-hidden="true">
        <span className="dots"><i /><i /><i /></span>
        <span className="code-tab">about.js</span>
      </div>
      <pre className="code-body" aria-hidden="true"><code>
        {shown.map((parts, i) => (
          <span className="code-line" key={i}>
            <span className="ln">{i + 1}</span>
            {parts.map(([t, cls], j) => <span className={`tk-${cls}`} key={j}>{t}</span>)}
            {!done && i === caretLine && <span className="code-caret" />}
          </span>
        ))}
        <span className="code-line">
          <span className="ln">{LINES.length + 1}</span>
          {done && <span className="tk-cmt">{'// ready to work together'}</span>}
          {done && <span className="code-caret" />}
        </span>
      </code></pre>
      {/* full text for screen readers, since the visible code types out */}
      <figcaption className="sr-only">
        {profile.name}, {profile.roles[0]} in {profile.location}. Available for new projects.
      </figcaption>
    </figure>
  );
}
