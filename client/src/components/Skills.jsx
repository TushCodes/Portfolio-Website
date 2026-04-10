import { useDispatch, useSelector } from 'react-redux';
import { setActiveCategory } from '../store/slices/skillsSlice';

const categories = ['All', 'Frontend', 'Backend', 'DevOps'];

const categoryColors = {
  Frontend: 'from-blue-500 to-cyan-500',
  Backend: 'from-green-500 to-emerald-500',
  DevOps: 'from-orange-500 to-amber-500',
};

export default function Skills() {
  const dispatch = useDispatch();
  const { items, activeCategory } = useSelector((state) => state.skills);

  const filtered = activeCategory === 'All' ? items : items.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-mono text-sm mb-2">// what I work with</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="gradient-text">Skills</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => dispatch(setActiveCategory(cat))}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-accent text-white glow'
                  : 'glass text-text-secondary hover:text-accent hover:border-accent border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((skill) => (
            <div key={skill._id} className="glass rounded-xl p-5 card-hover">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="font-semibold text-text-primary">{skill.name}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${categoryColors[skill.category] || 'from-accent to-purple-500'} text-white mt-1 inline-block`}
                  >
                    {skill.category}
                  </span>
                </div>
                <span className="text-accent font-bold font-mono text-lg">{skill.level}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent to-purple-500 rounded-full transition-all duration-700"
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
