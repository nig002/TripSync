import { CalendarDate } from "../../utils/constants";
import { Typography, Card, CardActionArea } from "@mui/material";
import { alpha } from "@mui/material/styles";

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
        backgroundColor: isSelected ? alpha("#000000", 0.1) : "#FFFFFF",
      }}
    >
      <CardActionArea
        sx={{
          paddingTop: "10px",
          paddingBottom: "10px",
          paddingLeft: "50px",
          paddingRight: "50px",
        }}
      >
        <Typography variant="h6" color={isSelected ? "inherit" : "primary"}>
          <Typography variant="h6" color={isSelected ? "inherit" : "primary"}>
            {date.toLocaleString("default", { weekday: "short" })}
          </Typography>
        </Typography>
        <Typography variant="h6" color={isSelected ? "inherit" : "primary"}>
          {formattedDate}
        </Typography>
      </CardActionArea>
    </Card>
  );
};

export default CalendarDateItem;
