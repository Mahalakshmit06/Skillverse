import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Categories() {
  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold mb-10">
          Explore Categories
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            "Web Development",
            "UI/UX Design",
            "Video Editing",
            "AI Development",
            "Graphic Design",
            "Full Stack Development",
          ].map((item) => (
            <div
              key={item}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl"
            >
              <h2 className="text-2xl font-bold text-purple-700">
                {item}
              </h2>
            </div>
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Categories;