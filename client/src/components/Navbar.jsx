import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleNav, closeNav } from '../store/slices/uiSlice';
import { Link } from 'react-scroll';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaCode } from 'react-icons/fa';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const { navOpen } = useSelector((state) => state.ui);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link to="home" smooth duration={500} className="cursor-pointer flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
            <FaCode className="text-white text-sm" />
          </div>
          <span className="font-bold text-lg text-white">
            Tush<span className="text-accent">Dev</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                smooth
                duration={500}
                offset={-70}
                className="text-text-secondary hover:text-accent-light cursor-pointer transition-colors duration-200 text-sm font-medium relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg border border-accent text-accent hover:bg-accent hover:text-white transition-all duration-200 text-sm font-medium"
            >
              Resume
            </a>
          </li>
        </ul>

        <button
          onClick={() => dispatch(toggleNav())}
          className="md:hidden text-text-primary hover:text-accent transition-colors"
          aria-label="Toggle menu"
        >
          {navOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <div
        className={`md:hidden glass border-t border-accent/20 transition-all duration-300 overflow-hidden ${
          navOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                smooth
                duration={500}
                offset={-70}
                onClick={() => dispatch(closeNav())}
                className="text-text-secondary hover:text-accent-light cursor-pointer transition-colors duration-200 font-medium"
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-accent font-medium">
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
