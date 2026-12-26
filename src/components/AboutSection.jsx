import { Code2, Server, Database, Layout, Wrench } from 'lucide-react';

function AboutSection() {
  const skillCategories = [
    {
      name: 'Languages',
      icon: Code2,
      skills: ['Python', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
      name: 'Frontend',
      icon: Layout,
      skills: ['React.js', 'Tailwind CSS'],
    },
    {
      name: 'Backend',
      icon: Server,
      skills: ['Django', 'Node.js', 'Express.js'],
    },
    {
      name: 'Database',
      icon: Database,
      skills: ['PostgreSQL', 'MySQL', 'SQL'],
    },
    {
      name: 'Tools & Design',
      icon: Wrench,
      skills: ['Git', 'GitHub', 'VS Code', 'Adobe Photoshop', 'Illustrator', 'InDesign'],
    },
  ];

  return (
    <section id="about" className="relative w-full scroll-mt-24 border-t border-slate-900 bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            About & Technical Stack
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Skills &amp; Background
          </h2>
        </div>

        {/* Clean Cardless Tech Stack List */}
        <div className="divide-y divide-slate-800/70 border-y border-slate-800/70">
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.name}
                className="group flex flex-col gap-3 py-5 transition-colors duration-200 sm:flex-row sm:items-center sm:gap-8 sm:py-6"
              >
                <div className="flex items-center gap-3 sm:w-48 sm:shrink-0">
                  <Icon
                    size={16}
                    className="text-blue-400 transition-transform duration-200 group-hover:scale-110"
                  />
                  <h3 className="text-sm font-semibold tracking-wide text-slate-200 transition-colors group-hover:text-white">
                    {cat.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-slate-800/90 transition-all duration-200 hover:text-white hover:ring-blue-500/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
