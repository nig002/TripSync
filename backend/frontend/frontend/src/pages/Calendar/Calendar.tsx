import React from "react";
import "./Calendar.css";
import CalendarInfo from "../../components/CalendarInfo/CalendarInfo";
import { useParams } from "react-router-dom";

const Calendar: React.FC = () => {
  const planId = Number(localStorage.getItem("plan_id"));

  return (
    <div>
      <div className="calendar-container">
        <CalendarInfo planId={planId} />
      </div>
    </div>
  );
};

export default Calendar;
