
import profile from '../assets/profile.jpeg'

import {
  GraduationCap,
  Code2,
  MapPin,
  BriefcaseBusiness,
  Sparkles
} from 'lucide-react'

function About() {
  return (
    <section className="min-h-screen bg-[#050816] text-white px-6 md:px-16 py-32">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-14">
          <p className="text-cyan-400 tracking-[0.3em] font-semibold text-sm">
            GET TO KNOW ME
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            About <span className="text-cyan-400">Me.</span>
          </h1>

          <p className="text-slate-400 mt-4">
            Discover my background, passion and journey in technology.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Profile Image */}
          <div className="relative max-w-md mx-auto w-full">
            <div className="absolute -inset-3 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-3xl blur-2xl opacity-20" />

            <div className="relative rounded-3xl overflow-hidden border border-cyan-400/30">
              <img
                src={profile}
                alt="Pritam Chambhare"
                className="w-full h-[480px] object-cover object-top"
              />

              <div className="absolute bottom-0 w-full p-6 bg-gradient-to-t from-slate-950 to-transparent">
                <h2 className="text-2xl font-bold">
                  Pritam Chambhare
                </h2>
                <p className="text-cyan-400 mt-1">
                  Java Full Stack Developer
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div>
            <div className="flex items-center gap-2 text-cyan-400 mb-5">
              <Sparkles size={20} />
              <span className="font-semibold tracking-wider">
                WHO I AM
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Building ideas into
              <span className="text-cyan-400"> digital solutions.</span>
            </h2>

            <p className="text-slate-400 leading-8 mt-6">
              I am a Computer Science Engineering graduate specializing
              in Java Full Stack Development. I enjoy building responsive
              web applications, developing REST APIs, and solving
              real-world problems using modern technologies.
            </p>

            <p className="text-slate-400 leading-8 mt-4">
              My technical experience includes Java, Spring Boot,
              Hibernate, React.js and MySQL. I continuously work on
              improving my development skills through practical projects
              and learning new technologies.
            </p>

            {/* Information Cards */}
            <div className="grid sm:grid-cols-2 gap-4 mt-8">

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-cyan-400/50 transition">
                <GraduationCap className="text-cyan-400 mb-3" size={27} />
                <h3 className="font-semibold">Education</h3>
                <p className="text-sm text-slate-400 mt-2">
                  B.Tech – Computer Science
                </p>
                <p className="text-sm text-slate-500">
                  2025 Graduate
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-cyan-400/50 transition">
                <Code2 className="text-cyan-400 mb-3" size={27} />
                <h3 className="font-semibold">Specialization</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Java Full Stack
                </p>
                <p className="text-sm text-slate-500">
                  Backend & Frontend
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-cyan-400/50 transition">
                <MapPin className="text-cyan-400 mb-3" size={27} />
                <h3 className="font-semibold">Location</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Nagpur, Maharashtra
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-cyan-400/50 transition">
                <BriefcaseBusiness className="text-cyan-400 mb-3" size={27} />
                <h3 className="font-semibold">Career Goal</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Software Engineer
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default About
