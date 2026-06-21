import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("skillverseUser")
    );

    if (!user) {
      alert("Please Register First");
      return;
    }

    if (
      email === user.email &&
      password === user.password
    ) {
      alert("Login Successful");

      localStorage.setItem("isLoggedIn", "true");

      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-purple-50 px-6">

        <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-md">

          <h1 className="text-4xl font-bold text-center text-purple-700 mb-8">
            Welcome Back
          </h1>

          <form onSubmit={handleLogin} className="space-y-5">

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border p-3 rounded-xl"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border p-3 rounded-xl"
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-5">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-purple-600 font-semibold"
            >
              Register
            </Link>
          </p>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Login;