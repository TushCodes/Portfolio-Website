import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/slices/projectsSlice';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { FiCode } from 'react-icons/fi';

const filters = ['all', 'featured'];

const tagColors = [
  'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'bg-green-500/10 text-green-400 border-green-500/20',
  'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
];

export default function Projects() {
  const dispatch = useDispatch();
  const { items, filter } = useSelector((state) => state.projects);

  const filtered = filter === 'all' ? items : items.filter((p) => p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-mono text-sm mb-2">// things I&apos;ve built</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="flex justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => dispatch(setFilter(f))}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-200 ${
                filter === f
                  ? 'bg-accent text-white glow'
                  : 'glass text-text-secondary hover:text-accent border border-transparent hover:border-accent'
              }`}
            >
              {f === 'all' ? 'All Projects' : 'Featured'}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project, idx) => (
            <div key={project._id} className="glass rounded-2xl overflow-hidden card-hover group">
              <div className="h-48 bg-gradient-to-br from-secondary to-primary flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-purple-600/10" />
                <div className="relative text-8xl font-black text-accent/10 select-none group-hover:text-accent/20 transition-colors duration-300">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <FiCode className="absolute text-accent/30 text-6xl group-hover:text-accent/50 transition-colors duration-300" />
                {project.featured && (
                  <span className="absolute top-3 right-3 text-xs px-2 py-1 bg-accent/20 border border-accent/30 text-accent-light rounded-full">
                    Featured
                  </span>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag, i) => (
                    <span
                      key={tag}
                      className={`text-xs px-2 py-1 rounded-md border ${tagColors[i % tagColors.length]}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
                  >
                    <FaGithub size={16} />
                    Code
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
                  >
                    <FaExternalLinkAlt size={14} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
