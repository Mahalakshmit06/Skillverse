function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-2xl font-bold">
              SkillVerse
            </h2>

            <p className="mt-4 text-gray-300">
              Connecting clients and freelancers through
              a professional freelance marketplace.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2">
              <li>Home</li>
              <li>About</li>
              <li>Browse Jobs</li>
              <li>Dashboard</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Contact
            </h3>

            <p>Email: skillverse@gmail.com</p>
            <p>Instagram: @skillverse</p>
            <p>LinkedIn: SkillVerse</p>
            <p>YouTube: SkillVerse Official</p>
          </div>

        </div>

        <hr className="my-8" />

        <p className="text-center text-gray-400">
          © 2026 SkillVerse. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;