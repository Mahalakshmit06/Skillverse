import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

function FreelancerProfile() {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const freelancers = {
    1: {
      name: "Arjun Kumar",
      domain: "Full Stack Developer",
      experience: "5+ Years Experience",
      rating: "4.9",
      image: "/freelancers/freelancer 1.jpg",

      about:
        "Experienced Full Stack Developer specializing in React, Node.js, Express.js and MongoDB. Successfully delivered scalable web applications for startups and enterprises worldwide.",

      skills: [
        "React",
        "Node.js",
        "MongoDB",
        "Express.js",
        "Tailwind CSS",
        "JavaScript",
      ],

      projects: [
        "E-Commerce Platform",
        "Hospital Management System",
        "Restaurant Ordering App",
      ],
    },

    2: {
      name: "Priya Sharma",
      domain: "UI/UX Designer",
      experience: "4+ Years Experience",
      rating: "4.8",
      image: "/freelancers/freelancer 2.jpg",

      about:
        "Creative UI/UX Designer with expertise in user research, wireframing, prototyping and modern interface design. Passionate about creating engaging digital experiences that improve user satisfaction.",

      skills: [
        "Figma",
        "Adobe XD",
        "Wireframing",
        "Prototyping",
        "User Research",
        "UI Design",
      ],

      projects: [
        "Banking Mobile App",
        "Food Delivery App UI",
        "E-Learning Platform Design",
      ],
    },

    3: {
      name: "Rahul Verma",
      domain: "AI / ML Engineer",
      experience: "6+ Years Experience",
      rating: "4.9",
      image: "/freelancers/freelancer 3.jpg",

      about:
        "AI and Machine Learning Engineer specializing in predictive analytics, deep learning, computer vision and intelligent automation systems. Delivered AI solutions for multiple industries.",

      skills: [
        "Python",
        "TensorFlow",
        "PyTorch",
        "Machine Learning",
        "Deep Learning",
        "Data Science",
      ],

      projects: [
        "AI Chatbot",
        "Customer Prediction System",
        "Face Recognition Application",
      ],
    },

    4: {
      name: "Meera Patel",
      domain: "Video Editor",
      experience: "7+ Years Experience",
      rating: "5.0",
      image: "/freelancers/freelancer 4.jpg",

      about:
        "Professional Video Editor helping creators, influencers and brands create high-quality video content for YouTube, Instagram, marketing campaigns and corporate promotions.",

      skills: [
        "Adobe Premiere Pro",
        "After Effects",
        "Color Grading",
        "Motion Graphics",
        "Video Editing",
        "Storytelling",
      ],

      projects: [
        "YouTube Channel Editing",
        "Corporate Brand Videos",
        "Instagram Reels Campaign",
      ],
    },
  };

  const freelancer = freelancers[id];

  if (!freelancer) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <h1 className="text-3xl font-bold">
            Freelancer Not Found
          </h1>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-20">

        {/* PROFILE HEADER */}
        <div className="bg-white shadow-xl rounded-3xl p-10">

          <div className="grid md:grid-cols-3 gap-10">

            {/* IMAGE */}
            <div>

              <img
                src={freelancer.image}
                alt={freelancer.name}
                className="w-full h-80 object-cover rounded-3xl shadow-lg"
              />

            </div>

            {/* DETAILS */}
            <div className="md:col-span-2">

              <h1 className="text-5xl font-bold text-slate-800">
                {freelancer.name}
              </h1>

              <p className="text-purple-600 text-2xl mt-3">
                {freelancer.domain}
              </p>

              <p className="mt-4 text-lg">
                ⭐ {freelancer.rating} Rating
              </p>

              <p className="mt-2 text-gray-600">
                {freelancer.experience}
              </p>

              <p className="mt-6 text-gray-700 leading-8">
                {freelancer.about}
              </p>

              <div className="flex gap-4 mt-8 flex-wrap">

                <button className="bg-purple-600 text-white px-8 py-3 rounded-xl hover:bg-purple-700 transition">
                  Hire Now
                </button>

                <button className="border border-purple-600 text-purple-600 px-8 py-3 rounded-xl hover:bg-purple-50 transition">
                  Message
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* SKILLS */}
        <div className="mt-16">

          <h2 className="text-3xl font-bold mb-6">
            Skills & Expertise
          </h2>

          <div className="flex flex-wrap gap-4">

            {freelancer.skills.map((skill) => (
              <span
                key={skill}
                className="bg-purple-100 text-purple-700 px-5 py-2 rounded-full"
              >
                {skill}
              </span>
            ))}

          </div>

        </div>

        {/* PROJECTS */}
        <div className="mt-16">

          <h2 className="text-3xl font-bold mb-6">
            Completed Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {freelancer.projects.map((project) => (
              <div
                key={project}
                className="bg-white shadow-lg rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold">
                  {project}
                </h3>

                <p className="mt-3 text-gray-600">
                  Successfully delivered with excellent quality,
                  client satisfaction and on-time completion.
                </p>
              </div>
            ))}

          </div>

        </div>

        {/* REVIEWS */}
        <div className="mt-16">

          <h2 className="text-3xl font-bold mb-6">
            Client Reviews
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white shadow-lg rounded-2xl p-6">

              <div className="text-yellow-500 text-xl">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="mt-4 text-gray-700">
                Excellent communication and outstanding
                quality of work. Highly recommended.
              </p>

            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6">

              <div className="text-yellow-500 text-xl">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="mt-4 text-gray-700">
                Delivered before deadline and exceeded
                expectations in every aspect.
              </p>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default FreelancerProfile;