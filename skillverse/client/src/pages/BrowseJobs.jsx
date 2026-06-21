import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function BrowseJobs() {

  const jobs = [
    {
      title: "Build E-Commerce Website",
      budget: "₹50,000",
      category: "Web Development",
    },
    {
      title: "Design Mobile App UI",
      budget: "₹25,000",
      category: "UI/UX Design",
    },
    {
      title: "AI Chatbot Development",
      budget: "₹80,000",
      category: "AI Development",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold mb-10">
          Browse Jobs
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {jobs.map((job, index) => (

            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl p-6"
            >

              <h2 className="text-xl font-bold">
                {job.title}
              </h2>

              <p className="mt-3 text-purple-600">
                {job.category}
              </p>

              <p className="mt-3">
                Budget: {job.budget}
              </p>

              <button className="mt-5 bg-purple-600 text-white px-6 py-2 rounded-xl">
                Apply
              </button>

            </div>

          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default BrowseJobs;