
import { useState } from "react";
import { Menu, X, Download, Code2 } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

 const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

        {/* Logo */}
       <a href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600">
            <Code2 size={23} className="text-white" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-white">
            PRITAM<span className="text-cyan-400">.DEV</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="text-sm font-medium text-slate-300 transition duration-300 hover:text-cyan-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Resume Button */}
        <div className="hidden md:block">
         <a
  href="/resume.pdf"
  download="Pritam_Chambhare_Resume.pdf"
  className="mt-5 inline-flex items-center rounded-lg bg-cyan-400 px-5 py-3 font-bold text-slate-950"
>
  <Download size={16} className="mr-2" />
  Download Resume
</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 p-2 text-white md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-slate-950 px-6 py-5 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-white/5 py-3 text-slate-300 transition hover:text-cyan-400"
            >
              {link.name}
            </a>
          ))}

          <a
            href="https://drive.google.com/file/d/1gA2fuTkzv4vkNGIRFmv_PIntFS-XxRvb/view?usp=drive_link"
            download
            className="mt-5 inline-flex items-center rounded-lg bg-cyan-400 px-5 py-3 font-bold text-slate-950"
          >
            <Download size={16} className="mr-2" />
            Download Resume
          </a>
        </div>
      )}

    </header>
  );
}

export default Navbar;
