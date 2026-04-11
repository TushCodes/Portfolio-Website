import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { FiArrowDown } from 'react-icons/fi';

const roles = ['Full-Stack Developer', 'MERN Stack Engineer', 'React Specialist', 'API Architect'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-text-secondary">Available for work</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-slide-up">
          Hi, I&apos;m{' '}
          <span className="gradient-text">Tushar</span>
        </h1>

        <div className="text-2xl md:text-3xl text-text-secondary font-light mb-8 h-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <span className="text-accent-light font-mono">{displayed}</span>
          <span className="animate-pulse text-accent">|</span>
        </div>

        <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
          I craft high-performance web applications with modern technologies. Passionate about
          clean code, intuitive UX, and scalable architecture.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Link
            to="projects"
            smooth
            duration={500}
            offset={-70}
            className="px-8 py-4 bg-accent hover:bg-accent-light text-white font-semibold rounded-xl cursor-pointer transition-all duration-200 glow hover:scale-105"
          >
            View My Work
          </Link>
          <Link
            to="contact"
            smooth
            duration={500}
            offset={-70}
            className="px-8 py-4 glass border border-accent/40 hover:border-accent text-text-primary font-semibold rounded-xl cursor-pointer transition-all duration-200 hover:scale-105"
          >
            Get In Touch
          </Link>
        </div>

        <div className="flex justify-center gap-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          {[
            { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
            { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="w-11 h-11 glass rounded-lg flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent border border-transparent transition-all duration-200 hover:scale-110"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>

      <Link
        to="about"
        smooth
        duration={500}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer animate-bounce text-text-secondary hover:text-accent transition-colors"
      >
        <FiArrowDown size={24} />
      </Link>
    </section>
  );
}
