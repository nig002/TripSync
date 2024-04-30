import React, { useEffect, useState } from "react";
import { useAuthFunctions, client } from "../../utils/authentication_utils";
import "./PlanViewer.css";
import axios from "axios";
import PackingListViewer from "../PackingList/PackingList.tsx";
import PopupForm from "../PopupForm/PopupForm.tsx";

interface Plan {
  id: number;
  name: string;
}

interface AppUser {
  user_id: number;
  username: string;
}

interface Task {
  description: string;
  completed: boolean;
  plan_id: number;
}

const PlanViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { isAuthenticated } = useAuthFunctions();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [members, setMembers] = useState<AppUser[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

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

  const fetchTasks = async (planId: number) => {
    try {
      const response = await axios.get(`/list?plan_id=${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      // Verdt å merke at status 200-299 indikere ok respons
      if (response.status >= 200 && response.status < 300) {
        const data = response.data;
        setTasks(data);
      } else {
        throw new Error("Failed to fetch tasks");
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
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
        <div className="display1-style">
          <div className="sidebar-style">
            <h2 className="your-plans-sidebar">Your plans:</h2>
            {plans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => {
                  setSelectedPlan(plan);
                  fetchMembers(plan.id);
                  fetchTasks(plan.id);
                }}
                className="plan-sidebar-item"
              >
                <h2>{plan.name}</h2>
              </div>
            ))}
          </div>
          {selectedPlan && (
            <div>
              <h3 className="plan-title">{selectedPlan.name}</h3>
              <input type="file" accept="image/*" onChange={handleFileChange} />
              {selectedFile && (
                <img src={URL.createObjectURL(selectedFile)} alt="Preview" />
              )}

              <div className="plan-viewer-container">
                <div className="members">
                  <h4 className="mini-title">Members:</h4>
                  <ul>
                    {members.length > 0 ? (
                      members.map((member) => (
                        <li key={member.user_id}>{member.username}</li>
                      ))
                    ) : (
                      <li>No members found.</li>
                    )}
                  </ul>
                  <button className="add-pack-item-button">+</button>
                </div>
                <div className="packingLists">
                  <h4 className="mini-title">Packing Lists:</h4>
                  <PackingListViewer planId={selectedPlan.id} />
                </div>
                <div className="tasks">
                  <h4 className="mini-title">Tasks:</h4>
                  <ul>
                    {tasks.length > 0 ? (
                      tasks.map((task) => (
                        <li key={task.description}>
                          {task.description} -{" "}
                          {task.completed ? "Completed" : "Not completed"}
                        </li>
                      ))
                    ) : (
                      <li>No tasks found.</li>
                    )}
                  </ul>
                  <button className="add-pack-item-button">+</button>
                </div>
              </div>
            </div>
          )}
          {error && <p className="error">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default PlanViewer;
