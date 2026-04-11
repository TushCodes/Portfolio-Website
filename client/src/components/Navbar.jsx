import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleNav, closeNav } from '../store/slices/uiSlice';
import { Link } from 'react-scroll';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { name: 'About',    to: 'about'    },
  { name: 'Expertise', to: 'skills'  },
  { name: 'Work',     to: 'projects' },
  { name: 'Contact',  to: 'contact'  },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const { navOpen } = useSelector((state) => state.ui);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink/95 backdrop-blur-sm shadow-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link to="home" smooth duration={600} className="cursor-pointer">
          <span className="font-serif text-xl text-white tracking-wide">
            Tushar<span className="text-gold">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                smooth
                duration={600}
                offset={-80}
                className="text-mist hover:text-gold cursor-pointer transition-colors duration-200 text-sm font-medium tracking-wide"
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2 border border-gold text-gold hover:bg-gold hover:text-ink rounded text-sm font-medium tracking-wide transition-all duration-200"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => dispatch(toggleNav())}
          className="md:hidden text-mist hover:text-gold transition-colors"
          aria-label="Toggle menu"
        >
          {navOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden bg-ink border-t border-ink-border transition-all duration-300 overflow-hidden ${
          navOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-6 py-5 gap-5">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                smooth
                duration={600}
                offset={-80}
                onClick={() => dispatch(closeNav())}
                className="text-mist hover:text-gold cursor-pointer transition-colors duration-200 font-medium tracking-wide"
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-gold font-medium">
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
