import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./Signup/Signup"; // Import client and submitLogout
import Planner from "./Planner/planner";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Create from "./Plancreator/create";
import TripOverview from "./TripOverview/TripOverview";
import Profile from "./Profile/Profile";
import About from "./About/About";
import Contact from "./Contact/Contact";
import LandingPage from "./LandingPage/LandingPage";
import { useUser } from "../utils/user_context";
import HomePage from "./HomePage/HomePage";
import CreatePlan from "./CreatePlan/CreatePlan";

function App() {
  const { isAuthenticated } = useUser();

  return (
    <>
      <div className="app">
        <Router>
          {/* <div className="header"> */}
            <Header />
          {/* </div> */}
          <div className="main-content">
            <Routes>
              {!isAuthenticated ? (
                <Route path="/" element={<LandingPage />} />
              ) : (
                <Route path="/" element={<HomePage />} />
              )}
              <Route path="/signup" element={<Signup />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/create/plan" element={<CreatePlan />} />
              <Route path="/create" element={<Create />} />
              <Route path="/calendar" element={<TripOverview />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          {!isAuthenticated && (
            <div className="footer">
              <Footer />
            </div>
          )}
        </Router>
      </div>
    </>
  );
}

export default App;
