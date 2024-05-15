import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import LandingPage from "./LandingPage/LandingPage";
import HomePage from "./HomePage/HomePage";
import CreatePlan from "./CreatePlan/CreatePlan";
import TripOverview from "./TripOverview/TripOverview";
import Profile from "./Profile/Profile";
import About from "./About/About";
import Contact from "./Contact/Contact";
import { useAuthFunctions } from "../utils/authentication_utils";

function App() {
  const { isAuthenticated } = useAuthFunctions();

  return (
    <div className="app">
      <Router>
        {/* Display header on all pages */}
        <Header />

        {/* Main body */}
        <div className="main-content">
          <Routes>
            {!isAuthenticated ? (
              <Route path="/" element={<LandingPage />} />
            ) : (
              <Route path="/" element={<HomePage />} />
            )}

            <Route path="/create/trip" element={<CreatePlan />} />
            <Route path="/trip" element={<TripOverview />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Not used */}
            {/* <Route path="/signup" element={<Signup />} />
              <Route path="/create" element={<Create />} />
              <Route path="/planner" element={<Planner />} /> */}
          </Routes>
        </div>

        {/* Display footer for authenticated users */}
        {!isAuthenticated && (
          <div className="footer">
            <Footer />
          </div>
        )}
      </Router>
    </div>
  );
}

export default App;
