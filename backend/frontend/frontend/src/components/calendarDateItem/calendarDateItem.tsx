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
        backgroundColor: isSelected ? alpha("#000000", 0.06) : "#FFFFFF",
        borderRadius: "0px", 
      }}
    >
      <CardActionArea
        sx={{
            paddingBottom: "10px",
            paddingTop: "10px",
            paddingRight: "38px",
            paddingLeft: "38px",
        }}
      >
        <Typography variant="h6" color={isSelected ? "primary" : "grey"}>
          {calendarDate.title}
        </Typography>
        <Typography variant="body1" color={isSelected ? "primary" : "grey"}>
          {date.toLocaleString("default", { weekday: "short" })} {formattedDate}
        </Typography>
      </CardActionArea>
    </Card>
  );
};

export default CalendarDateItem;
