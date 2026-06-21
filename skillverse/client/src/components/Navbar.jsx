import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    alert("Logged Out Successfully");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}

        <Link to="/" className="flex items-center gap-3">

          

          <h1 className="text-2xl font-bold text-purple-700">
            SkillVerse
          </h1>

        </Link>

        {/* NAVIGATION */}

        <div className="hidden md:flex items-center gap-6 font-medium">

          <Link
            to="/"
            className="hover:text-purple-600 transition"
          >
            Home
          </Link>

          <Link
            to="/browse-jobs"
            className="hover:text-purple-600 transition"
          >
            Explore
          </Link>

          <Link
            to="/about"
            className="hover:text-purple-600 transition"
          >
            About
          </Link>

          <Link
            to="/post-project"
            className="hover:text-purple-600 transition"
          >
            Post Project
          </Link>

          <Link
            to="/dashboard"
            className="hover:text-purple-600 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/messages"
            className="hover:text-purple-600 transition"
          >
            Messages
          </Link>

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="hover:text-purple-600 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;