export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-slate-800">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h2 className="text-3xl font-bold mb-6 text-blue-500">
            About Me
          </h2>

          <p className="text-slate-300 leading-relaxed mb-4">
            I am a Computer Science graduate specializing in full-stack 
            development using React.js and ASP.NET Core.
          </p>

          <p className="text-slate-300 leading-relaxed">
            I focus on building scalable RESTful APIs, secure authentication 
            systems using JWT, and modular backend architectures following 
            N-Tier principles. I am passionate about solving real-world 
            problems with clean and efficient code.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-700">
          <ul className="space-y-4 text-slate-300">
            <li>📍 Location: Pune, India</li>
            <li>🎓 B.Tech in Computer Science</li>
            <li>☁️ AWS & Azure Certified</li>
            <li>💼 Open to Full-Stack Roles</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
