import { useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import Signup from "./Signup/Signup"; // Import client and submitLogout
import Planner from "./Planner/planner";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Create from "./Plancreator/create";
import Calendar from "./Calendar/Calendar";
// import Profile from "./Profile/Profile";
import About from "./About/About";
import Contact from "./Contact/Contact";

function App() {
  const [count, setCount] = useState(0);
  const reactLogo = "/static/react.svg";
  const viteLogo = "/static/vite.svg";
  const djangoLogo = "/static/django.svg";

  // Content component for your existing content
  const Content = () => (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        <a href="https://www.djangoproject.com" target="_blank">
          <img src={djangoLogo} className="logo django" alt="Django logo" />
        </a>
      </div>
      <h1>Vite + React + Django</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );

  return (
    <div className="app">
      <Router>
        <div className="header">
          <Header />
        </div>
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/content" element={<Content />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/create" element={<Create />} />
            <Route path="/calendar" element={<Calendar />} />
            {/* <Route path="/profile" element={<Profile />} /> */}

            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <div className="footer">
          <Footer />
        </div>
      </Router>
    </div>
  );
}

export default App;
