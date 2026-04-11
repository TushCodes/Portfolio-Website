import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/slices/projectsSlice';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const filters = ['all', 'featured'];

export default function Projects() {
  const dispatch = useDispatch();
  const { items, filter } = useSelector((state) => state.projects);

  const filtered = filter === 'all' ? items : items.filter((p) => p.featured);

  return (
    <section id="projects" className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <div className="mb-14">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">Selected Work</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight">
            Projects &amp; Builds
          </h2>
          <div className="gold-divider mt-5" />
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => dispatch(setFilter(f))}
              className={`px-4 py-1.5 rounded-full text-sm font-medium tracking-wide transition-all duration-200 ${
                filter === f
                  ? 'bg-navy text-white'
                  : 'border border-paper-border text-slate hover:border-navy hover:text-navy'
              }`}
            >
              {f === 'all' ? 'All Projects' : 'Featured'}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article key={project._id} className="card group flex flex-col">
              {/* Card top accent bar */}
              <div className="h-1 w-full bg-gold rounded-t-xl" />

              <div className="p-7 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-serif text-xl text-charcoal leading-snug group-hover:text-navy transition-colors">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="shrink-0 text-xs px-2.5 py-1 bg-gold/10 text-gold border border-gold/30 rounded-full">
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-slate text-sm leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 bg-paper border border-paper-border text-slate rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-5 pt-4 border-t border-paper-border">
                  {project.githubUrl && project.githubUrl !== '#' && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate hover:text-navy font-medium transition-colors"
                    >
                      <FaGithub size={14} />
                      View Code
                    </a>
                  )}
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate hover:text-navy font-medium transition-colors"
                    >
                      <FaExternalLinkAlt size={12} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-14">
          <a
            href="https://github.com/TushCodes"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 border border-navy text-navy hover:bg-navy hover:text-white rounded text-sm font-medium tracking-wide transition-all duration-200"
          >
            <FaGithub size={15} />
            View All Repositories
          </a>
        </div>

      </div>
    </section>
  );
}
