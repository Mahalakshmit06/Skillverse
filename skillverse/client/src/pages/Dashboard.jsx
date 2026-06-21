import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Navigate } from "react-router-dom";

function Dashboard() {
  const isLoggedIn =
    localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  const user = JSON.parse(
    localStorage.getItem("skillverseUser")
  );

  return (
    <>
      <Navbar />

      <div className="grid md:grid-cols-4 gap-6 mt-10">

  <div className="bg-white p-8 rounded-2xl shadow-lg">
    <h2 className="font-bold text-xl">Projects</h2>
    <p className="mt-3">12 Active Projects</p>
  </div>

  <div className="bg-white p-8 rounded-2xl shadow-lg">
    <h2 className="font-bold text-xl">Proposals</h2>
    <p className="mt-3">18 Submitted</p>
  </div>

  <div className="bg-white p-8 rounded-2xl shadow-lg">
    <h2 className="font-bold text-xl">Messages</h2>
    <p className="mt-3">25 New Messages</p>
  </div>

  <div className="bg-white p-8 rounded-2xl shadow-lg">
    <h2 className="font-bold text-xl">Reviews</h2>
    <p className="mt-3">4.9 Average Rating</p>
  </div>

</div>

      <Footer />
    </>
  );
}

export default Dashboard;