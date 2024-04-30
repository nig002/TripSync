import React from "react";
import "./Contact.css";

const creators = [
  {
    name: "Daniel Alexander Efe Kilic Sordal",
    role: "Software Engineer & Lead Designer",
    email: "alice@tripsync.com",
    phone: "+47 123 45 670",
  },
  {
    name: "Jørgen Wennberg Pettersen",
    role: "Software Engineer",
    email: "jpe130@uit.no",
    phone: "+47 123 45 671",
  },
  {
    name: "Sivert Bottolfsen",
    role: "Software Engineer & Designer",
    email: "charlie@tripsync.com",
    phone: "+47 123 45 672",
  },
  {
    name: "Nemanja Ignjic",
    role: "Software Engineer",
    email: "nig002@uit.no",
    phone: "+47 123 45 673",
  },
];

const ContactPage: React.FC = () => {
  return (
    <div className="contact-page">
      <h1>Meet the Creators</h1>
      <p>Get to know the team behind TripSync.</p>
      <div className="creators-list">
        {creators.map((creator, index) => (
          <div key={index} className="creator-card">
            <h2>{creator.name}</h2>
            <p>{creator.role}</p>
            <p>
              Email: <a href={`mailto:${creator.email}`}>{creator.email}</a>
            </p>
            <p>Phone: {creator.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactPage;
