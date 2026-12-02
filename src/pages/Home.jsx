
import {
  ArrowUpRight,
  Download,
  Code2,
  Sparkles
} from "lucide-react";

import { Link } from "react-router-dom";

function Home() {
  const resumePath = `${import.meta.env.BASE_URL}resume.pdf`;

  return (
    <section
      id="home"
      className="min-h-screen bg-[#050816] text-white flex items-center px-6 md:px-16 pt-24"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-cyan-400 font-medium mb-4">
            <Sparkles size={16} className="inline mr-2" />
            Welcome to my portfolio
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I'm <span className="text-cyan-400">Pritam</span>
            <br />
            Chambhare
          </h1>

          <h2 className="text-xl md:text-2xl text-slate-300 mt-5">
            Java Full Stack Developer
          </h2>

          <p className="text-slate-400 mt-6 leading-7 max-w-xl">
            I build modern, responsive web applications using
            Java, Spring Boot, React.js and MySQL.
            I enjoy solving problems and creating useful digital experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">

            {/* View Projects */}
            <Link
              to="/projects"
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-lg transition duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              View Projects
              <ArrowUpRight size={18} />
            </Link>

            {/* Download Resume */}
            <a
              href={resumePath}
              download="Pritam_Chambhare_Resume.pdf"
              className="flex items-center gap-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 px-6 py-3 rounded-lg transition duration-300"
            >
              Download CV
              <Download size={18} />
            </a>

          </div>
        </div>

        {/* Right Visual */}
        <div className="flex justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border border-cyan-400/30 bg-cyan-400/5 shadow-[0_0_80px_rgba(34,211,238,0.15)] flex items-center justify-center">
            <Code2
              size={120}
              className="text-cyan-400"
              strokeWidth={1}
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
