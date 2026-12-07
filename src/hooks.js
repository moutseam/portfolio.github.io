import { useEffect, useRef, useState } from 'react';

/** Fades elements with the "reveal" class in as they scroll into view. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

/** Returns the id of the section currently on screen. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids]);
  return active;
}

/** Types and deletes each word in turn. */
export function useTyping(words, { type = 90, erase = 45, hold = 1600 } = {}) {
  const [text, setText] = useState('');
  const state = useRef({ word: 0, deleting: false });

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return;
    }
    const { word, deleting } = state.current;
    const full = words[word % words.length];
    let delay = deleting ? erase : type;

    if (!deleting && text === full) delay = hold;
    if (deleting && text === '') delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) {
        state.current.deleting = true;
        setText(full.slice(0, -1));
      } else if (deleting && text === '') {
        state.current = { word: word + 1, deleting: false };
        setText(words[(word + 1) % words.length].slice(0, 1));
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, words, type, erase, hold]);

  return text;
}
