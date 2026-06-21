import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold mb-8">
          About SkillVerse
        </h1>

        <p className="text-lg text-gray-600 leading-8">
          SkillVerse is a freelance marketplace platform that
          connects talented professionals with clients worldwide.
          Businesses can post projects, freelancers can submit
          proposals, and both can collaborate through a secure
          and user-friendly environment.
        </p>

      </div>

      <Footer />
    </>
  );
}

export default About;