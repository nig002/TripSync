import React, { useEffect, useState } from "react";
import "./CalendarInfo.css";
import axios from "axios";

interface CalendarDateItem {
  id: number;
  calendarDate: CalendarDate;
  title: string;
  description: string;
  time_from: string;
  time_to: string;
}

interface CalendarDate {
  date: string;
  title: string;
  description: string;
}

const CalendarInfo: React.FC<{ planId: number }> = ({ planId }) => {
  const [calendarItems, setCalendarItems] = useState<CalendarDateItem[]>([]);

  const fetchCalendarItems = async () => {
    console.log("Fetching calendar items for plan", planId);
    try {
      const response = await axios.get(`/api/calendar-items/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status >= 200 && response.status < 300) {
        const data = response.data;
        console.log("Fetched data:", data);
        setCalendarItems(data);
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

  const groupedEntries = calendarItems.reduce((groups, item) => {
    const date = item.calendarDate.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(item);
    return groups;
  }, {} as Record<string, CalendarDateItem[]>);

  function getDayOfWeek(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { weekday: "long" });
  }

  return (
    <div className="Calendar-info-container scroll-view">
      {Object.entries(groupedEntries).map(([date, items]) => (
        <div key={date} className="day-container">
          <div className="day-title">
            <h3>
              {getDayOfWeek(date)} - {date}
            </h3>{" "}
            {/* Show the day of the week */}
            <h2>{items[0].calendarDate.title}</h2>
            <p>{items[0].calendarDate.description}</p>
          </div>
          {items.map((item: CalendarDateItem) => (
            <div key={item.id} className="calendar-entry">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p>
                {item.time_from} - {item.time_to}
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default CalendarInfo;
