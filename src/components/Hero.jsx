export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center text-center px-6">
      <div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Hi, I'm <span className="text-blue-500">Vipul Maurya</span>
        </h1>

        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Full-Stack Developer specializing in React.js and ASP.NET Core,
          building scalable and secure web applications.
          <p className="text-slate-400 mb-8">
  React • ASP.NET Core • SQL Server • Cloud Certified
</p>

        </p>

        <div className="space-x-4">
          <a
            href="#projects"
            className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-blue-500 px-6 py-3 rounded-lg hover:bg-blue-500 hover:text-white transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
