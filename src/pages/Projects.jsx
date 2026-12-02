
import {
  ArrowUpRight,
 
  Layers,
  ExternalLink
} from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Task Sphere',
    category: 'Project & Task Management System',
    description:
      'A full-stack project management application featuring project creation, task assignment, progress tracking and deadline management.',
    technologies: [
      'Spring Boot',
      'React.js',
      'Hibernate',
      'MySQL',
      'JWT'
    ],
    features: [
      'JWT-based authentication',
      'Role-based dashboard',
      'Task assignment and tracking',
      'REST API development'
    ],
    image: null
  },
  {
    number: '02',
    title: 'E-Commerce Website',
    category: 'Full Stack Web Application',
    description:
      'An e-commerce platform with product and category management, authentication, shopping cart and order processing.',
    technologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'REST APIs'
    ],
    features: [
      'Product and category management',
      'User authentication',
      'Shopping cart operations',
      'Order lifecycle management'
    ],
    image: null
  },
  {
    number: '03',
    title: 'Bank Management System',
    category: 'Banking Application',
    description:
      'A banking application developed to manage customer accounts, deposits, withdrawals, transactions and balance inquiries.',
    technologies: [
      'Java',
      'Hibernate',
      'MySQL'
    ],
    features: [
      'Account management',
      'Deposit and withdrawal',
      'Balance inquiry',
      'Transaction handling'
    ],
    image: null
  }
]

function Projects() {
  return (
    <section className="min-h-screen bg-[#050816] text-white px-6 md:px-16 py-32">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-[0.3em]">
            MY WORK
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Featured <span className="text-cyan-400">Projects.</span>
          </h1>

          <p className="text-slate-400 mt-5 max-w-2xl leading-7">
            A selection of applications I have developed using
            Java, Spring Boot, React.js and database technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid lg:grid-cols-2 gap-8">

          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] hover:border-cyan-400/40 transition duration-300"
            >

              {/* Screenshot Placeholder */}
              <div className="h-64 bg-gradient-to-br from-slate-900 via-blue-950 to-cyan-950 flex flex-col items-center justify-center relative">

                <Layers size={55} className="text-cyan-400/80" />

                <p className="text-slate-400 text-sm mt-4">
                  Project Preview
                </p>

                <span className="absolute top-5 left-5 text-cyan-400 font-mono">
                  {project.number}
                </span>

              </div>

              {/* Project Details */}
              <div className="p-7">

                <p className="text-cyan-400 text-sm font-medium">
                  {project.category}
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  {project.title}
                </h2>

                <p className="text-slate-400 leading-7 mt-4">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-white mb-3">
                    Key Features
                  </h3>

                  <ul className="grid sm:grid-cols-2 gap-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-sm text-slate-400 flex items-start gap-2"
                      >
                        <span className="text-cyan-400">▹</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-7">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-2 rounded-lg bg-cyan-400/10 text-cyan-300 border border-cyan-400/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </article>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="text-center mt-16">
          <p className="text-slate-400">
            Every project is another opportunity to learn and build better.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Projects
