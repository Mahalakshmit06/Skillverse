import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Client",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "skillverseUser",
      JSON.stringify(formData)
    );

    alert("Registration Successful!");

    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-purple-50 px-6">

        <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-md">

          <h1 className="text-4xl font-bold text-center text-purple-700 mb-8">
            Create Account
          </h1>

          <form onSubmit={handleRegister} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full border p-3 rounded-xl"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full border p-3 rounded-xl"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full border p-3 rounded-xl"
              onChange={handleChange}
              required
            />

            <select
              name="role"
              className="w-full border p-3 rounded-xl"
              onChange={handleChange}
            >
              <option>Client</option>
              <option>Freelancer</option>
            </select>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700"
            >
              Register
            </button>

          </form>

          <p className="text-center mt-5">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-purple-600 font-semibold"
            >
              Login
            </Link>
          </p>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Register;