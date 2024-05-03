import AspectRatio from "@mui/joy/AspectRatio";
import Card from "@mui/joy/Card";
import Typography from "@mui/joy/Typography";
import Stack from "@mui/joy/Stack";

const trips: {
  name: string;
  date: string;
  activities: number;
  days: number;
}[] = [];

trips.push({
  name: "Trip to Paris",
  date: "20 APR 2024",
  activities: 4,
  days: 7,
});
trips.push({
  name: "Trip to Tromsø",
  date: "10 JUN 2024",
  activities: 2,
  days: 50,
});
trips.push({
  name: "Trip to London",
  date: "3 OCT 2024",
  activities: 5,
  days: 107,
});

export default function TripList() {
  const handleCardClick = (trip: {
    name: string;
    date: string;
    activities: number;
    days: number;
  }) => {
    // Handle card click event here
    trip.name; //navigate the user to /trip/<tripId>
  };

  return (
    <Stack spacing={2} direction="row" alignItems="center">
      {trips.map((trip, index) => (
        <Card
          key={index}
          onClick={() => handleCardClick(trip)}
          variant="outlined"
          sx={{ width: 300, cursor: "pointer", margin: "5rm" }}
        >
          <AspectRatio>
            <img
              src="https://images.unsplash.com/photo-1502657877623-f66bf489d236?auto=format&fit=crop&w=800"
              srcSet="https://images.unsplash.com/photo-1502657877623-f66bf489d236?auto=format&fit=crop&w=800&dpr=2 2x"
              alt=""
            />
          </AspectRatio>
          <div>
            <Typography level="title-md">{trip.name}</Typography>
            <Typography level="body-sm">{trip.date}</Typography>
          </div>
        </Card>
      ))}
    </Stack>
  );
}
