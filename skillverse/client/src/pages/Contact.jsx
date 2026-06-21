import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold mb-10">
          Contact Us
        </h1>

        <div className="bg-white p-8 rounded-3xl shadow-lg">

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-xl"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-xl"
            />

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full border p-3 rounded-xl"
            />

            <button className="bg-purple-600 text-white px-8 py-3 rounded-xl">
              Send Message
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Contact;