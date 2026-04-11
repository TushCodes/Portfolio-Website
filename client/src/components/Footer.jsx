import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';

const links = [
  { name: 'About',    to: 'about'    },
  { name: 'Expertise', to: 'skills'  },
  { name: 'Work',     to: 'projects' },
  { name: 'Contact',  to: 'contact'  },
];

const socials = [
  { icon: FaGithub,  href: 'https://github.com/TushCodes', label: 'GitHub'   },
  { icon: FaLinkedin, href: 'https://linkedin.com',         label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-ink-border py-12">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <Link to="home" smooth duration={600} className="cursor-pointer">
            <span className="font-serif text-xl text-white tracking-wide">
              Tushar<span className="text-gold">.</span>
            </span>
          </Link>

          {/* Nav links */}
          <ul className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  smooth
                  duration={600}
                  offset={-80}
                  className="text-mist hover:text-gold text-sm cursor-pointer transition-colors tracking-wide"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Social icons */}
          <div className="flex gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-mist hover:text-gold transition-colors"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-10 pt-8 border-t border-ink-border">
          <p className="text-mist/50 text-xs">
            © {new Date().getFullYear()} Tushar Kansal. All rights reserved.
          </p>
          <Link
            to="home"
            smooth
            duration={600}
            className="w-9 h-9 border border-ink-border hover:border-gold text-mist hover:text-gold rounded flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <FiArrowUp size={15} />
          </Link>
        </div>

      </div>
    </footer>
  );
}
