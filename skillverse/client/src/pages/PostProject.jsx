import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function PostProject() {
  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold mb-10">
          Post a Project
        </h1>

        <form className="bg-white shadow-xl rounded-3xl p-8 space-y-5">

          <input
            type="text"
            placeholder="Project Title"
            className="w-full border p-3 rounded-xl"
          />

          <textarea
            placeholder="Project Description"
            rows="5"
            className="w-full border p-3 rounded-xl"
          />

          <select className="w-full border p-3 rounded-xl">
            <option>Web Development</option>
            <option>UI/UX Design</option>
            <option>AI Development</option>
            <option>Video Editing</option>
          </select>

          <input
            type="number"
            placeholder="Budget (₹)"
            className="w-full border p-3 rounded-xl"
          />

          <button className="bg-purple-600 text-white px-8 py-3 rounded-xl">
            Post Project
          </button>

        </form>

      </div>

      <Footer />
    </>
  );
}

export default PostProject;