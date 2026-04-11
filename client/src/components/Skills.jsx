import { useDispatch, useSelector } from 'react-redux';
import { setActiveCategory } from '../store/slices/skillsSlice';

const categories = ['All', 'Frontend', 'Backend', 'DevOps'];

// Colour badge for each category
const categoryStyle = {
  Frontend: 'bg-blue-50  text-blue-700  border border-blue-200',
  Backend:  'bg-green-50 text-green-700 border border-green-200',
  DevOps:   'bg-amber-50 text-amber-700 border border-amber-200',
  Other:    'bg-slate-50 text-slate-700 border border-slate-200',
};

export default function Skills() {
  const dispatch = useDispatch();
  const { items, activeCategory } = useSelector((state) => state.skills);

  const filtered = activeCategory === 'All'
    ? items
    : items.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-ink">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <div className="mb-14">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">Expertise</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">
            Technologies &amp; Tools
          </h2>
          <div className="gold-divider mt-5" />
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => dispatch(setActiveCategory(cat))}
              className={`px-4 py-1.5 rounded-full text-sm font-medium tracking-wide transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gold text-ink'
                  : 'border border-ink-border text-mist hover:border-gold hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill) => (
            <div key={skill._id} className="card-dark p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-white text-sm">{skill.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full mt-1.5 inline-block ${categoryStyle[skill.category] || categoryStyle.Other}`}>
                    {skill.category}
                  </span>
                </div>
                <span className="text-gold font-bold text-lg">{skill.level}%</span>
              </div>
              {/* Progress bar */}
              <div className="h-1.5 bg-ink-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
