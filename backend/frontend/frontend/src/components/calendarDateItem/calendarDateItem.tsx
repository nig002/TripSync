import { CalendarDate } from "../../utils/constants";
import { Typography, Card, CardActionArea } from "@mui/material";

interface CalendarDateItemProps {
  calendarDate: CalendarDate;
  selectedDate: CalendarDate | null;
  setSelectedDate: React.Dispatch<React.SetStateAction<CalendarDate | null>>;
}

const CalendarDateItem: React.FC<CalendarDateItemProps> = ({
  calendarDate,
  selectedDate,
  setSelectedDate,
}) => {
  const isSelected = selectedDate?.id === calendarDate.id;

  const date = new Date(calendarDate.date);

  const formattedDate = `${date.getDate()} ${date.toLocaleString("default", {
    month: "short",
  })}`;

  return (
    <Card
      onClick={() => setSelectedDate(calendarDate)}
      className={isSelected ? "selected" : ""}
      elevation={0}
      sx={{
        background: isSelected
          ? "linear-gradient(90deg, rgba(0,0,0,0.05) 10%, rgba(0,0,0,0.05) 90%, white)"
          : "#FFFFFF",
        borderRadius: "2px",
      }}
    >
      <CardActionArea
        sx={{
          padding: "10px 3px",
          width: "161px",
        }}
      >
        <Typography variant="h6" color={isSelected ? "primary" : "grey"}>
          {date
            .toLocaleString("default", { weekday: "long" })
            .charAt(0)
            .toUpperCase() +
            date.toLocaleString("default", { weekday: "long" }).slice(1)}
        </Typography>
        <Typography variant="body1" color={isSelected ? "primary" : "grey"}>
          {formattedDate}
        </Typography>
      </CardActionArea>
    </Card>
  );
};

export default CalendarDateItem;
