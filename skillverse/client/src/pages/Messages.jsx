import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Messages() {
  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold mb-10">
          Messages
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            Contacts List
          </div>

          <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-lg">

            <div className="h-80 border rounded-xl p-4 mb-4">
              Chat Window
            </div>

            <div className="flex gap-3">

              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 border p-3 rounded-xl"
              />

              <button
                className="bg-purple-600 text-white px-6 rounded-xl"
              >
                Send
              </button>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Messages;