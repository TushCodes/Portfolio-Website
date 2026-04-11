import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowDown, FiMail } from 'react-icons/fi';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-ink overflow-hidden"
    >
      {/* Subtle background texture — diagonal lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'repeating-linear-gradient(135deg, #C59B32 0, #C59B32 1px, transparent 0, transparent 50%)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Soft radial glow behind the text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-navy/20 blur-[120px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 text-center animate-fade-in">
        {/* Available badge */}
        <div className="inline-flex items-center gap-2 border border-gold/30 rounded-full px-4 py-1.5 mb-10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-mist text-xs tracking-widest uppercase">Open to Opportunities</span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6">
          Tushar
          <span className="block text-gold italic">Kansal</span>
        </h1>

        {/* Role / tagline */}
        <p className="text-mist text-lg md:text-xl font-light max-w-xl mx-auto mb-4 leading-relaxed">
          Full-Stack Developer &amp; MERN Specialist
        </p>

        {/* One-liner value proposition */}
        <p className="text-slate text-sm md:text-base max-w-2xl mx-auto mb-12 leading-loose">
          I design and build scalable web applications — from intuitive interfaces
          to robust back-end systems — with a focus on quality and reliability.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mb-14">
          <Link
            to="work"
            smooth
            duration={600}
            offset={-80}
            className="px-8 py-3.5 bg-gold hover:bg-gold-light text-ink font-semibold rounded text-sm tracking-wide cursor-pointer transition-all duration-200"
          >
            View My Work
          </Link>
          <Link
            to="contact"
            smooth
            duration={600}
            offset={-80}
            className="px-8 py-3.5 border border-mist/40 hover:border-gold text-mist hover:text-gold font-medium rounded text-sm tracking-wide cursor-pointer transition-all duration-200"
          >
            Get In Touch
          </Link>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-5">
          {[
            { icon: FaGithub,  href: 'https://github.com/TushCodes', label: 'GitHub'   },
            { icon: FaLinkedin, href: 'https://linkedin.com',         label: 'LinkedIn' },
            { icon: FiMail,    href: 'mailto:hello@tushardev.com',    label: 'Email'    },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="w-10 h-10 border border-ink-border hover:border-gold text-mist hover:text-gold rounded flex items-center justify-center transition-all duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <Link
        to="about"
        smooth
        duration={600}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer text-mist/40 hover:text-gold transition-colors animate-bounce"
      >
        <FiArrowDown size={22} />
      </Link>
    </section>
  );
}
