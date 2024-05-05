import React, { useEffect, useState } from "react";
import axios from "axios";

interface CalendarDateItem {
  id: number;
  title: string;
  description: string;
  time_from: string;
  time_to: string;
}

interface CalendarDate {
  id: number;
  date: string;
  title: string;
  description: string;
  items: CalendarDateItem[];
}

const CalendarInfo: React.FC<{ planId: number }> = ({ planId }) => {
  const [calendarDates, setCalendarDates] = useState<CalendarDate[]>([]);

  const fetchCalendarItems = async () => {
    console.log("Fetching calendar items for plan", planId);
    try {
      const response = await axios.get(`/api-calendar-items/${planId}/`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status >= 200 && response.status < 300) {
        console.log("data:", response.data);
        setCalendarDates(response.data); // Assuming the API returns an array of CalendarDate objects
      } else {
        throw new Error("Failed to fetch calendar items");
      }
    } catch (error) {
      console.error("Error fetching calendar items:", error);
    }
  };

  useEffect(() => {
    fetchCalendarItems();
  }, [planId]);

  const formatTime = (timeStr: string) => {
    return timeStr.substr(0, 5); // Extracts and returns only the HH:mm part of the time string
  };

  return (
    <div>
      {calendarDates.map((calendarDate, index) => (
        <div key={index}>
          <h3>
            {calendarDate.title} - {calendarDate.date}
          </h3>
          <p>{calendarDate.description}</p>
          <div>
            {calendarDate.items.map((item) => (
              <div key={item.id}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <p>
                  Time: {formatTime(item.time_from)} -{" "}
                  {formatTime(item.time_to)}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CalendarInfo;
