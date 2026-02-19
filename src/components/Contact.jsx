export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-800 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-500">
          Contact Me
        </h2>

        <p className="text-slate-300 mb-8">
          Let’s build something great together.
        </p>

        <div className="space-y-4 text-slate-300">
          <p>Email: vipulmaurya94508@gmail.com</p>
          <p>Location: Pune, India</p>
        </div>

        <div className="mt-8">
          <a
            href="mailto:vipulmaurya94508@gmail.com"
            className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send Email
          </a>
          <div className="mt-6 flex justify-center space-x-6">
  <a
    href="https://github.com/YOUR_GITHUB"
    target="_blank"
    className="hover:text-blue-400 transition"
  >
    GitHub
  </a>

  <a
    href="https://linkedin.com/in/YOUR_LINKEDIN"
    target="_blank"
    className="hover:text-blue-400 transition"
  >
    LinkedIn
  </a>
</div>

        </div>
      </div>
    </section>
  );
}
