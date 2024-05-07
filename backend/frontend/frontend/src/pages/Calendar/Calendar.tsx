import React from "react";
import "./Calendar.css";
import CalendarInfo from "../../components/CalendarInfo/CalendarInfo";

const Calendar: React.FC = () => {
  const planId = 16; //hardcoded for testing
  return (
    <div>
      <div className="calendar-container">
        <CalendarInfo planId={planId} />
      </div>
    </div>
  );
};

export default Calendar;
