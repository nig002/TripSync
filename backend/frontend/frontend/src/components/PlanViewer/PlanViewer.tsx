import React, { useEffect, useState } from "react";
import { useAuthFunctions, client } from "../../utils/authentication_utils";
import "./PlanViewer.css";

interface Plan {
  id: number;
  name: string;
}

interface AppUser {
  user_id: number;
  username: string;
}

const PlanViewer: React.FC = () => {
  const { isAuthenticated } = useAuthFunctions();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [members, setMembers] = useState<AppUser[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Fetch all plans
  const fetchPlans = async () => {
    try {
      const response = await client.get("/plans/");
      if (response.status === 200) {
        setPlans(response.data);
      } else {
        setError("Failed to fetch plans");
      }
    } catch (err) {
      setError("An error occurred while fetching plans");
    }
  };

  // Fetch members of a selected plan
  const fetchMembers = async (planId: number) => {
    try {
      console.log("Fetching members for plan", planId);
      const response = await client.get(`/plans/${planId}/members`);
      if (response.status === 200) {
        setMembers(response.data);
      } else {
        setError("Failed to fetch members");
      }
    } catch (err) {
      setError("An error occurred while fetching members");
    }
  };

  // Effect to fetch plans when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchPlans();
    }
  }, [isAuthenticated]);

  // UI Rendering
  return (
    <div>
      {!isAuthenticated ? (
        <h2>Log in to manage your plans</h2>
      ) : (
        <div style={{ display: "flex" }}>
          <div className="sidebar-style">
            <h2 className="your-plans-sidebar">Your plans:</h2>
            {plans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => {
                  setSelectedPlan(plan);
                  fetchMembers(plan.id);
                }}
                className="plan-sidebar-item"
              >
                <h3>{plan.name}</h3>
              </div>
            ))}
          </div>
          {selectedPlan && (
            <div>
              <h3>{selectedPlan.name}</h3>
              <h4>Members:</h4>
              <ul>
                {members.length > 0 ? (
                  members.map((member) => (
                    <li key={member.user_id}>{member.username}</li>
                  ))
                ) : (
                  <li>No members found.</li>
                )}
              </ul>
            </div>
          )}
          {error && <p className="error">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default PlanViewer;
