import { FaDownload } from 'react-icons/fa';
import { FiBriefcase, FiLayers, FiDatabase } from 'react-icons/fi';

// Key statistics displayed in the About section
const stats = [
  { label: 'Years of Experience', value: '3+' },
  { label: 'Projects Delivered',  value: '20+' },
  { label: 'Satisfied Clients',   value: '15+' },
  { label: 'GitHub Repositories', value: '27+' },
];

// Core service offerings
const services = [
  {
    icon: FiLayers,
    title: 'Frontend Engineering',
    desc: 'Crafting responsive, accessible interfaces with React, Redux Toolkit, and Tailwind CSS that users love.',
  },
  {
    icon: FiBriefcase,
    title: 'Backend Development',
    desc: 'Building secure, scalable REST APIs with Node.js, Express, and middleware best-practices.',
  },
  {
    icon: FiDatabase,
    title: 'Database Architecture',
    desc: 'Designing efficient MongoDB schemas and data pipelines for reliable, high-performance applications.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <div className="mb-16">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">About Me</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight">
            Building with purpose,<br />
            <span className="italic text-navy">delivering with precision.</span>
          </h2>
          <div className="gold-divider mt-5" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left column — avatar + stats */}
          <div className="space-y-8 animate-fade-up">
            {/* Avatar placeholder — professional monogram */}
            <div className="relative w-fit">
              <div className="w-56 h-56 rounded-2xl bg-ink flex items-center justify-center">
                <span className="font-serif text-7xl text-gold">T</span>
              </div>
              {/* Floating experience badge */}
              <div className="absolute -bottom-4 -right-4 bg-gold text-ink text-xs font-bold px-4 py-2 rounded shadow-lg">
                3+ Years
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map(({ label, value }) => (
                <div key={label} className="card p-5">
                  <div className="font-serif text-3xl text-navy font-bold">{value}</div>
                  <div className="text-slate text-sm mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — bio + services */}
          <div className="space-y-8 animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="space-y-4 text-slate leading-relaxed">
              <p className="text-charcoal text-lg font-medium">
                I&apos;m a Full-Stack Developer based in India, specialising in the MERN stack.
              </p>
              <p>
                With a strong foundation in both frontend and backend engineering, I build
                end-to-end web solutions that are reliable, maintainable, and built to scale.
                I take ownership of my work — from architecture decisions to final deployment.
              </p>
              <p>
                I believe great software is not just about the technology — it&apos;s about
                understanding the problem deeply and delivering something that genuinely works
                for the people who use it.
              </p>
            </div>

            {/* Resume CTA */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy hover:bg-ink text-white rounded text-sm font-medium tracking-wide transition-colors duration-200"
            >
              <FaDownload size={13} />
              Download Resume
            </a>

            {/* Service cards */}
            <div className="space-y-3 pt-2">
              {services.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card flex gap-4 p-4">
                  <div className="w-9 h-9 rounded bg-gold/10 flex items-center justify-center shrink-0">
                    <Icon className="text-gold" size={17} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal text-sm">{title}</h3>
                    <p className="text-slate text-xs mt-1 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
