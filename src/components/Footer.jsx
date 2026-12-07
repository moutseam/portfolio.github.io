import { BiUpArrowAlt } from 'react-icons/bi';
import { profile } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer container">
      <p>&copy; {new Date().getFullYear()} {profile.name}. Built with React.</p>
      <a href="#home" className="to-top" aria-label="Back to top"><BiUpArrowAlt aria-hidden="true" /></a>
    </footer>
  );
}
