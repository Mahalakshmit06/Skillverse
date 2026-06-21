import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Categories from "./pages/Categories";
import Freelancers from "./pages/Freelancers";
import FreelancerProfile from "./pages/FreelancerProfile";
import Dashboard from "./pages/Dashboard";
import Messages from "./pages/Messages";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";
import PostProject from "./pages/PostProject";
import BrowseJobs from "./pages/BrowseJobs";
import Contact from "./pages/Contact";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
<Route path="/categories" element={<Categories />} />
<Route path="/browse-jobs" element={<BrowseJobs />} />
<Route path="/post-project" element={<PostProject />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/messages" element={<Messages />} />
<Route path="/profile/:id" element={<FreelancerProfile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;