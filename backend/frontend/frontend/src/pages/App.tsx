import { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './Signup/Signup';
import Planner from './Planner/planner';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Create from './Plancreator/create';
import Profile from './Profile/Profile';
import About from './About/About';
import Contact from './Contact/Contact';
import LandingPage from './LandingPage/LandingPage';
import { useUser } from "../utils/user_context";


function App() {
  const { isAuthenticated } = useUser();

  const features = [
    {
      title: 'Feature One',
      description: 'This is a description of feature one.',
      image: 'https://source.unsplash.com/random/300x200?feature1',
    },
    {
      title: 'Feature Two',
      description: 'This is a description of feature two.',
      image: 'https://source.unsplash.com/random/300x200?feature2',
    },
    {
      title: 'Feature Three',
      description: 'This is a description of feature three.',
      image: 'https://source.unsplash.com/random/300x200?feature3',
    },
  ];

  const about = {
    title: 'About Our Company',
    description: 'We are a company that does things. We have a passion for doing things well.',
    image: 'https://lps-images.moneysmart.co/content/14743/content_image/7ff9325bcb75d0f104d3f2982410d2eb.png',
  };

  return (
    <>
    <div className="app">
      <Router>
        <div className="header">
          <Header />
        </div>
        <div className="main-content">
          <Routes>
          {!isAuthenticated && (
            <Route
              path="/"
              element={
                <LandingPage
                  backgroundImage="https://source.unsplash.com/random/1920x1080?landing"
                  headline="Welcome to Our Website"
                  subtitle="We provide amazing services."
                  ctaText="Get Started"
                  ctaLink="/signup"
                  features={features}
                  about={about}
                />
              }
            />
            )
          }
            <Route path="/signup" element={<Signup />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/create" element={<Create />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <div className="footer">
          <Footer />
        </div>
      </Router>
    </div>
  </>
  );
}

export default App;