import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/hero.png";

function Home() {
  const navigate = useNavigate();

  const freelancers = [
    {
      id: 1,
      name: "Arjun Kumar",
      domain: "Full Stack Developer",
      experience: "5+ Years Experience",
      image: "/freelancers/freelancer 1.jpg",
    },
    {
      id: 2,
      name: "Priya Sharma",
      domain: "UI/UX Designer",
      experience: "4+ Years Experience",
      image: "/freelancers/freelancer 2.jpg",
    },
    {
      id: 3,
      name: "Rahul Verma",
      domain: "AI / ML Engineer",
      experience: "6+ Years Experience",
      image: "/freelancers/freelancer 3.jpg",
    },
    {
      id: 4,
      name: "Meera Patel",
      domain: "Video Editor",
      experience: "7+ Years Experience",
      image: "/freelancers/freelancer 4.jpg",
    },
  ];

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-800 leading-tight">
              Connect With Skilled Freelancers Worldwide
            </h1>

            <p className="text-lg text-gray-600 mt-6 leading-8">
              SkillVerse is a professional freelance marketplace
              that helps businesses find talented freelancers
              in Web Development, UI/UX Design, AI Development,
              Video Editing and many other domains.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">

              <button
                onClick={() => navigate("/categories")}
                className="bg-purple-600 text-white px-8 py-4 rounded-xl hover:bg-purple-700 transition"
              >
                Get Started
              </button>

              <button
                onClick={() => navigate("/browse-jobs")}
                className="border border-purple-600 text-purple-600 px-8 py-4 rounded-xl hover:bg-purple-50 transition"
              >
                Explore Jobs
              </button>

            </div>
          </div>

          {/* HERO IMAGE */}
          <div>
            <img
              src={heroImage}
              alt="SkillVerse Hero"
              className="w-full h-[400px] object-cover rounded-3xl shadow-xl"
            />
          </div>

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-4">
            Popular Categories
          </h2>

          <p className="text-center text-gray-500 mb-12">
            Explore high-demand freelance categories
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              "Web Development",
              "UI/UX Design",
              "Video Editing",
              "AI Development",
              "Full Stack Development",
              "Graphic Design",
            ].map((category) => (
              <div
                key={category}
                onClick={() => navigate("/categories")}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition cursor-pointer"
              >
                <h3 className="text-xl font-semibold text-purple-700">
                  {category}
                </h3>

                <p className="mt-3 text-gray-600">
                  Hire experts and freelancers in {category}.
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* FEATURED FREELANCERS */}
      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-4">
            Featured Freelancers
          </h2>

          <p className="text-center text-gray-500 mb-12">
            Top rated professionals available on SkillVerse
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {freelancers.map((freelancer) => (

              <div
                key={freelancer.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >

                <div className="h-56 overflow-hidden">
                  <img
                    src={freelancer.image}
                    alt={freelancer.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5">

                  <h3 className="text-xl font-bold">
                    {freelancer.name}
                  </h3>

                  <p className="text-purple-600">
                    {freelancer.domain}
                  </p>

                  <p className="text-gray-500 mt-2">
                    {freelancer.experience}
                  </p>

                  <button
                    onClick={() =>
                      navigate(`/profile/${freelancer.id}`)
                    }
                    className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
                  >
                    View Profile
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* WHY SKILLVERSE */}
      <section className="bg-purple-50 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose SkillVerse
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-purple-700">
                Verified Professionals
              </h3>
              <p className="mt-3 text-gray-600">
                Work with trusted and skilled freelancers.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-purple-700">
                Secure Collaboration
              </h3>
              <p className="mt-3 text-gray-600">
                Communicate and manage projects efficiently.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-purple-700">
                Quality Results
              </h3>
              <p className="mt-3 text-gray-600">
                Receive high-quality work delivered on time.
              </p>
            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Home;