import React, { useEffect, useState } from "react";
import { useAuthFunctions, client } from "../../utils/authentication_utils";
import "./PlanViewer.css";

interface Group {
  id: number;
  name: string;
}

interface Plan {
  id: number;
  name: string;
}

const PlanViewer: React.FC = () => {
  const { isAuthenticated } = useAuthFunctions();
  const [groups, setGroups] = useState<Group[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      fetchGroups();
      fetchPlans();
    }
  }, [isAuthenticated]);

  const fetchGroups = async () => {
    try {
      const response = await client.get("/groups/");
      if (response.status !== 200) {
        throw new Error("Failed to fetch groups");
      }
      setGroups(response.data);
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
  };

  const fetchPlans = async () => {
    try {
      const response = await client.get("/plans/");
      if (response.status !== 200) {
        throw new Error("Failed to fetch plans");
      }
      setPlans(response.data);
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  };

  return (
    <div>
      <div style={{ display: "flex" }}>
        <div className="sidebar-style">
          <h2 className="your-plans-sidebar">Your plans:</h2>{" "}
          {plans.map((plan) => (
            <div key={plan.id} onClick={() => setSelectedPlan(plan)}>
              <h3>{plan.name}</h3>
            </div>
          ))}
        </div>
        {selectedPlan && (
          <div>
            <h3>{selectedPlan.name}</h3>
            <h1>Selected Plan info here...</h1>
            {/* Display other selected plan information here */}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlanViewer;
