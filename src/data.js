// All the site's content lives here — edit this file to update your portfolio.
import {
  FaFacebookF, FaTiktok, FaTelegram, FaInstagram, FaYoutube, FaXTwitter, FaPinterestP,
} from 'react-icons/fa6';
import {
  BiCodeAlt, BiPaint, BiMobileAlt, BiBarChartAlt2, BiCamera, BiEditAlt, BiDevices,
} from 'react-icons/bi';
import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiFigma, SiGithub, SiVite,
} from 'react-icons/si';

import p1 from './assets/portfolio1.jpg';
import p2 from './assets/portfolio2.jpg';
import p3 from './assets/portfolio3.jpg';
import p4 from './assets/portfolio4.jpg';
import p5 from './assets/portfolio5.jpg';
import p6 from './assets/portfolio6.jpg';

export const profile = {
  name: 'Puseam',
  roles: ['Frontend Developer', 'React Developer', 'UI/UX Designer'],
  location: 'Phnom Penh, Cambodia',
  email: 'puseam@example.com', // TODO: your real email
  phone: '+855 123 456 789', // TODO: your real phone
  telegram: 'seam_ironman',
  cv: 'cv.pdf',
  // Free form service: create a form at https://formspree.io and paste its ID here, e.g. 'xyzabcd'.
  // Leave empty to open the visitor's email app instead.
  // Never put a Telegram bot token in this project: everything here is public.
  formspreeId: '',
};

export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/@seamkh.khseam', Icon: FaFacebookF },
  { label: 'TikTok', href: 'https://www.tiktok.com/@seammout1', Icon: FaTiktok },
  { label: 'Telegram', href: 'https://t.me/seam_ironman', Icon: FaTelegram },
  { label: 'Instagram', href: 'https://www.instagram.com/mellodyseam', Icon: FaInstagram },
  { label: 'YouTube', href: 'https://www.youtube.com/@seamkh2202', Icon: FaYoutube },
  { label: 'X (Twitter)', href: 'https://twitter.com/seam_kh30856', Icon: FaXTwitter },
  { label: 'Pinterest', href: 'https://www.pinterest.com/seamkh1122/', Icon: FaPinterestP },
];

// Each skill shows its logo when you hover it. color = the logo's brand color.
// orbit: true = also shown around your photo when you hover it.
export const skills = [
  { name: 'React', Icon: SiReact, color: '#61DAFB', orbit: true },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', orbit: true },
  { name: 'HTML5', Icon: SiHtml5, color: '#E34F26', orbit: true },
  { name: 'CSS3', Icon: SiCss, color: '#2965F1', orbit: true },
  { name: 'Responsive design', Icon: BiDevices, color: '#22D3EE' },
  { name: 'UI/UX', Icon: SiFigma, color: '#F24E1E', orbit: true },
  { name: 'Git & GitHub', Icon: SiGithub, color: '#FFFFFF', orbit: true },
  { name: 'Vite', Icon: SiVite, color: '#A78BFA', orbit: true },
];

export const services = [
  { title: 'Web Development', text: 'Responsive, modern websites and web apps built with React and JavaScript.', Icon: BiCodeAlt },
  { title: 'UI/UX Design', text: 'Clean, user-friendly designs that improve experience and engagement.', Icon: BiPaint },
  { title: 'App Development', text: 'Cross-platform mobile apps with smooth performance and a modern UI.', Icon: BiMobileAlt },
  { title: 'Digital Marketing', text: 'Helping businesses grow online with SEO, social media and digital strategy.', Icon: BiBarChartAlt2 },
  { title: 'Photography', text: 'High-quality photos for events, branding and product showcases.', Icon: BiCamera },
  { title: 'Content Writing', text: 'Engaging blog posts, articles and copy tailored to your brand.', Icon: BiEditAlt },
];

// category must be one of: 'Web', 'App', 'Design'. Replace '#' with real links.
export const projects = [
  { title: 'Project One', category: 'Web', text: 'Web development project using HTML, CSS and JavaScript.', image: p1, demo: '#', code: '#' },
  { title: 'Project Two', category: 'Design', text: 'Responsive UI/UX design for a business website.', image: p2, demo: '#', code: '#' },
  { title: 'Project Three', category: 'Web', text: 'E-commerce website with a shopping cart and payment gateway.', image: p3, demo: '#', code: '#' },
  { title: 'Project Four', category: 'App', text: 'Mobile app for Android and iOS.', image: p4, demo: '#', code: '#' },
  { title: 'Project Five', category: 'Design', text: 'Branding and graphic design for a marketing campaign.', image: p5, demo: '#', code: '#' },
  { title: 'Project Six', category: 'Web', text: 'Content creation and blogging platform.', image: p6, demo: '#', code: '#' },
];
