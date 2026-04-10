import { FaDownload } from 'react-icons/fa';
import { FiCode, FiServer, FiDatabase } from 'react-icons/fi';

const stats = [
  { label: 'Years Experience', value: '3+' },
  { label: 'Projects Completed', value: '20+' },
  { label: 'Happy Clients', value: '15+' },
  { label: 'GitHub Repos', value: '30+' },
];

const services = [
  {
    icon: FiCode,
    title: 'Frontend Development',
    desc: 'Building responsive, interactive UIs with React, Redux, and Tailwind CSS.',
  },
  {
    icon: FiServer,
    title: 'Backend Development',
    desc: 'Creating robust REST APIs with Express.js, authentication, and middleware.',
  },
  {
    icon: FiDatabase,
    title: 'Database Design',
    desc: 'Designing efficient MongoDB schemas with Mongoose for scalable applications.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-mono text-sm mb-2">// get to know me</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="relative w-fit mx-auto lg:mx-0">
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-accent to-purple-600 flex items-center justify-center text-white text-8xl font-bold glow">
                T
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 glass rounded-xl flex items-center justify-center">
                <span className="text-accent font-bold text-sm font-mono">&lt;/&gt;</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ label, value }) => (
                <div key={label} className="glass rounded-xl p-4 text-center card-hover">
                  <div className="text-3xl font-black gradient-text">{value}</div>
                  <div className="text-text-secondary text-sm mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p className="text-lg">
                I&apos;m a passionate <span className="text-text-primary font-semibold">Full-Stack Developer</span> based
                in India, specializing in the MERN stack. I build end-to-end web applications that are
                both performant and visually stunning.
              </p>
              <p>
                My journey in software development started with curiosity and grew into a commitment
                to craft. I love turning complex problems into elegant solutions and continuously
                learning new technologies.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring open-source projects, contributing to
                the community, or leveling up my skills.
              </p>
            </div>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-light text-white rounded-xl transition-all duration-200 hover:scale-105 font-semibold"
            >
              <FaDownload size={14} />
              Download Resume
            </a>

            <div className="space-y-4 pt-4">
              {services.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4 glass rounded-xl p-4 card-hover">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Icon className="text-accent" size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{title}</h3>
                    <p className="text-text-secondary text-sm mt-1">{desc}</p>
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
