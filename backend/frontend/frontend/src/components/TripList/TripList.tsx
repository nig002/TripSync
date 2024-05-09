import { useEffect, useState } from "react";
import AspectRatio from "@mui/joy/AspectRatio";
import Typography from "@mui/joy/Typography";
import Stack from "@mui/joy/Stack";
import Card from "@mui/joy/Card";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { Plan } from "../../utils/constants";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function TripList() {
  const { isAuthenticated } = useAuthFunctions();
  const [plans, setPlans] = useState<Plan[]>([]);
  const navigate = useNavigate();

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

  interface Plan {
    id: number;
    name: string;
  }

  const handleCardClick = (trip: Plan) => {
    // Handle card click event
    localStorage.setItem("plan_id", trip.id.toString()); // Set plan_id in localStorage

    navigate(`/calendar`);
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      sx={{ flexWrap: "wrap" }}
    >
      {plans.length === 0 ? (
        <Typography level="body-md" sx={{ marginTop: "0.5em" }}>
          You have no plans yet.
        </Typography>
      ) : (
        plans
          .sort(
            (a, b) =>
              new Date(a.date_from).getTime() - new Date(b.date_from).getTime()
          )
          .map((trip, index) => (
            <Card
              key={index}
              onClick={() => handleCardClick(trip)}
              variant="outlined"
              sx={{ width: 300, cursor: "pointer", margin: "1rem" }}
            >
              <AspectRatio>
                <img
                  srcSet="https://images.unsplash.com/photo-1502657877623-f66bf489d236?auto=format&fit=crop&w=800&dpr=2 2x"
                  alt={trip.name}
                />
              </AspectRatio>
              <div>
                <Typography level="title-md">{trip.name}</Typography>
                <Typography level="body-sm">
                  {trip.date_from} to {trip.date_to}
                </Typography>
              </div>
            </Card>
          ))
      )}
    </Stack>
  );
}
