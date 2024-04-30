import React from "react";
import "./About.css";

const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About TripSync</h1>
        <p>Your ultimate group travel planning companion.</p>
      </section>
      <section className="about-content">
        <h2>Our Mission</h2>
        <p>
          At TripSync, we aim to simplify the complexities of group travel
          planning. Our mission is to provide a seamless and personalized
          experience that brings joy to the journey, from start to finish.
        </p>
        <h2>What We Offer</h2>
        <p>
          TripSync offers a range of features designed to make group travel a
          breeze: effortless group creation, shared itineraries, budget
          management, and more. With TripSync, everyone stays on the same page,
          making travel planning collaborative and fun.
        </p>
        <h2>Created by</h2>
        <div className="about-contibutors">
          <p>Daniel Alexander Efe Kilic Sordal</p>
          <p>Jørgen Wennberg Pettersen</p>
          <p>Sivert Bottolfsen</p>
          <p>Nemanja Ignjic</p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
