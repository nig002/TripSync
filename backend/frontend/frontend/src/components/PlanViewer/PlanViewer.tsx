import React, { useEffect, useState } from "react";
import { useAuthFunctions, client } from "../../utils/authentication_utils";
import "./PlanViewer.css";

interface Plan {
  id: number;
  name: string;
}

interface Member {
  id: number;
  name: string;
}

const PlanViewer: React.FC = () => {
  const { isAuthenticated } = useAuthFunctions();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [members, setMembers] = useState<Member[]>([]);

  const fetchMembers = async (planId: number) => {
    const response = await client.get(`/plans/${planId}/members`);
    if (response.status === 200) {
      setMembers(response.data);
    }
  };

  const fetchPlans = async () => {
    const response = await client.get("/plans/");
    if (response.status === 200) {
      setPlans(response.data);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchPlans();
    }
  }, [isAuthenticated]);

  return (
    <div>
      {!isAuthenticated ? (
        <h2>Log in to manage your plans</h2>
      ) : (
        <div style={{ display: "flex" }}>
          <div className="sidebar-style">
            <h2 className="your-plans-sidebar">Your plans:</h2>{" "}
            {plans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => {
                  setSelectedPlan(plan);
                  fetchMembers(plan.id);
                }}
              >
                <h3 className="plan-sidebar-item">{plan.name}</h3>
              </div>
            ))}
          </div>
          {selectedPlan && (
            <div>
              <h3>{selectedPlan.name}</h3>
              <h4>Members:</h4>
              <ul>
                {members.map((member) => (
                  <li key={member.id}>{member.name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PlanViewer;
