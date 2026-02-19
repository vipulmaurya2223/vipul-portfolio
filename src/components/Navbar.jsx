export default function Navbar() {
  return (
    <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-500">
          Vipul Maurya
        </h1>

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
  <a href="#about" className="hover:text-blue-400 transition">
    About
  </a>
  <a href="#skills" className="hover:text-blue-400 transition">
    Skills
  </a>
  <a href="#projects" className="hover:text-blue-400 transition">
    Projects
  </a>
  <a href="#contact" className="hover:text-blue-400 transition">
    Contact
  </a>

  <a
    href="/resume.pdf"
    className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Resume
  </a>
</div>

      </div>
    </nav>
  );
}
