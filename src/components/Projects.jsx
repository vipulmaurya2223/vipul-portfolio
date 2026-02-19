export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-12 text-blue-500 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Project 1 */}
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-bold mb-4">
              Expense Splitter App
            </h3>

            <p className="text-slate-300 mb-4">
              Full-stack web application built with React.js and ASP.NET Core
              allowing users to create groups, split expenses, and manage
              transactions securely.
            </p>

            <p className="text-sm text-blue-400">
              React.js • ASP.NET Core • SQL Server • JWT
            </p>
          </div>

          {/* Project 2 */}
          <div className="bg-slate-800/60 backdrop-blur-md p-8 rounded-xl border border-slate-700 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition duration-300">
            <h3 className="text-xl font-bold mb-4">
              AI Volume & Brightness Controller
            </h3>

            <p className="text-slate-300 mb-4">
              AI-powered system using OpenCV and Mediapipe to control
              brightness and volume via hand gestures in real-time.
            </p>

            <p className="text-sm text-blue-400">
              Python • OpenCV • Mediapipe • NumPy
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
