
import {
  Code2,
  Server,
  Monitor,
  Database,
  Wrench,
  Layers,
  Sparkles
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming Languages',
    subtitle: 'Core coding technologies',
    icon: Code2,
    skills: ['Java', 'JavaScript', 'SQL']
  },
  {
    title: 'Backend Development',
    subtitle: 'Server-side development',
    icon: Server,
    skills: [
      'Spring Boot',
      'Hibernate',
      'JDBC',
      'Servlets',
      'JSP',
      'REST APIs',
      'Microservices',
      'Netflix Eureka'
    ]
  },
  {
    title: 'Frontend Development',
    subtitle: 'User interface development',
    icon: Monitor,
    skills: ['React.js', 'HTML', 'CSS', 'Tailwind CSS']
  },
  {
    title: 'Database',
    subtitle: 'Data storage and management',
    icon: Database,
    skills: ['MySQL']
  },
  {
    title: 'Tools & Technologies',
    subtitle: 'Development workflow',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Maven', 'Docker (Basics)']
  },
  {
    title: 'Core Concepts',
    subtitle: 'Computer science fundamentals',
    icon: Layers,
    skills: ['OOP', 'DBMS', 'MVC Architecture']
  }
]

function Skills() {
  return (
    <section className="min-h-screen bg-[#050816] text-white px-6 md:px-16 py-32">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-[0.3em] text-sm font-semibold">
            MY TECHNICAL EXPERTISE
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Skills & <span className="text-cyan-400">Technologies</span>
          </h1>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-7">
            Technologies and tools I use to build web applications,
            develop backend services and solve technical problems.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <div
                key={group.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 hover:border-cyan-400/50 hover:bg-cyan-400/[0.04] transition duration-300"
              >

                {/* Card Icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-950 transition">
                  <Icon size={25} />
                </div>

                <h2 className="text-xl font-bold mt-6">
                  {group.title}
                </h2>

                <p className="text-sm text-slate-500 mt-2">
                  {group.subtitle}
                </p>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 rounded-lg text-sm text-cyan-100 bg-slate-800 border border-white/5 hover:border-cyan-400/50 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            )
          })}

        </div>

        {/* Bottom Message */}
        <div className="mt-14 text-center">
          <Sparkles className="text-cyan-400 mx-auto mb-3" size={25} />

          <p className="text-slate-400">
            Always learning. Always building. Always improving.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Skills
