export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-slate-800">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-12 text-blue-500 text-center">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Programming */}
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">Programming</h3>
            <ul className="text-slate-300 space-y-2">
              <li>Python</li>
              <li>C#</li>
              <li>JavaScript</li>
            </ul>
          </div>

          {/* Frontend */}
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">Frontend</h3>
            <ul className="text-slate-300 space-y-2">
              <li>React.js</li>
              <li>Redux</li>
              <li>HTML5 / CSS3</li>
              <li>Bootstrap</li>
            </ul>
          </div>

          {/* Backend */}
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">Backend</h3>
            <ul className="text-slate-300 space-y-2">
              <li>ASP.NET Core</li>
              <li>RESTful APIs</li>
              <li>JWT Authentication</li>
              <li>SQL Server</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
