import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaTwitter, FaCode } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact'];
const socials = [
  { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="border-t border-accent/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Link to="home" smooth duration={500} className="cursor-pointer flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
              <FaCode className="text-white text-sm" />
            </div>
            <span className="font-bold text-lg text-white">
              Tush<span className="text-accent">Dev</span>
            </span>
          </Link>

          <ul className="flex flex-wrap justify-center gap-6">
            {links.map((name) => (
              <li key={name}>
                <Link
                  to={name.toLowerCase()}
                  smooth
                  duration={500}
                  offset={-70}
                  className="text-text-secondary hover:text-accent text-sm cursor-pointer transition-colors"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-text-secondary hover:text-accent transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8 pt-8 border-t border-accent/10">
          <p className="text-text-secondary text-sm">
            © {new Date().getFullYear()} TusharDev. Built with React + Redux + Tailwind CSS.
          </p>
          <Link
            to="home"
            smooth
            duration={500}
            className="w-10 h-10 glass rounded-lg flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent border border-transparent transition-all duration-200 cursor-pointer hover:scale-110"
          >
            <FiArrowUp size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
