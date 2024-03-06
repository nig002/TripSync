// src/Home.tsx
import React from 'react';
import './Home.css'; // Make sure the CSS file is updated as needed for new styles
import { Link } from 'react-router-dom';



const Home: React.FC = () => {
  return (
    <div className="home">
      <h1>Welcome to the Group Travel Planner</h1>
      <p>Plan your group travels easily and efficiently with our comprehensive tools.</p>

      {/* Additional Text and Links */}
      <section className="features-section">
        <h2>Features</h2>
        <ul className="Featurelist">
          <li>Create and manage travel itineraries</li>
          <li>Share plans with group members</li>
          <li>Vote on preferred destinations and activities</li>
          <li>Track expenses and budget for the trip</li>
        </ul>
      </section>

      {/* Call to Action Buttons */}
      <section className="cta-buttons">
        <button onClick={() => console.log('Navigate to planner')}>Start Planning</button>
        <button onClick={() => console.log('Open travel guides')}>Explore Destinations</button>
      </section>

      {/* Additional Information or Links */}
      <section>
        <h2>Get Started</h2>
        <p>Join thousands of groups who have simplified their travel planning with us.</p>
        <Link to="/signup">Sign Up Now</Link> 
      </section>
    </div>
  );
};

export default Home;
