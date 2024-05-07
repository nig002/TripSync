import { useEffect, useState } from "react";
import AspectRatio from "@mui/joy/AspectRatio";
import Typography from "@mui/joy/Typography";
import Stack from "@mui/joy/Stack";
import Card from "@mui/joy/Card";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { Plan } from "../../utils/constants";
import axios from "axios";

export default function TripList() {
  const { isAuthenticated } = useAuthFunctions();
  const [plans, setPlans] = useState<Plan[]>([]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchPlans();
    }
  }, [isAuthenticated]);

  const fetchPlans = async () => {
    try {
      const response = await axios.get("/plans/");
      setPlans(response.data);
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  };

  const handleCardClick = (trip: Plan) => {
    // Handle card click event here
    trip.name; //navigate the user to /trip/<tripId>
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent={"center"}
      sx={{ flexWrap: "wrap" }}
    >
      {plans.map((trip, index) => (
        <Card
          key={index}
          onClick={() => handleCardClick(trip)}
          variant="outlined"
          sx={{ width: 300, cursor: "pointer", margin: "1rem" }}
        >
          <AspectRatio>
            <img
              src="https://images.unsplash.com/photo-1502657877623-f66bf489d236?auto=format&fit=crop&w=800" //TODO: Replace with actual image
              srcSet="https://images.unsplash.com/photo-1502657877623-f66bf489d236?auto=format&fit=crop&w=800&dpr=2 2x"
              alt={trip.name}
            />
          </AspectRatio>
          <div>
            <Typography level="title-md">{trip.name}</Typography>
            <Typography level="body-sm">Display date here</Typography>
          </div>
        </Card>
      ))}
    </Stack>
  );
}
