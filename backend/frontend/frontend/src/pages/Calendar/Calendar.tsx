import React, { useState, useEffect } from "react";
import "./Calendar.css";
import CalendarInfo from "../../components/CalendarInfo/CalendarInfo";
import PackingList from "../../components/PackingList/PackingList";
import axios from "axios";

const Calendar: React.FC = () => {
  const planId = Number(localStorage.getItem("plan_id"));
  const [planName, setPlanName] = useState<string>("Loading...");

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        console.log("Fetching plan ID FOR:", planId);
        const response = await axios.get(`/plan/${planId}`);
        setPlanName(response.data.name);
      } catch (error) {
        console.error("Error fetching plan:", error);
        setPlanName("Failed to load plan");
      }
    };

    if (planId) {
      fetchPlan();
    }
  }, [planId]);

  return (
    <div>
      <h2 className="trip-title">{planName}</h2>
      <hr className="line" />
      <div className="overview-container">
        <div className="calendar-container">
          <CalendarInfo planId={planId} />
        </div>
        <div className="packingList-container">
          <PackingList planId={planId} />
        </div>
      </div>
    </div>
  );
};

export default Calendar;
