import React, { useEffect, useState } from 'react';
import { useAuthFunctions } from "../../utils/authentication_utils";
import { client } from "../../utils/constants";
import { Link } from 'react-router-dom';
import axios from 'axios';
import './planner.css'

interface Task {
    id: number;
    description: string;
}

interface Plan {
    id: number;
    name: string;
}

const App: React.FC = () => {
    const { isAuthenticated } = useAuthFunctions();
    const [taskInput, setTaskInput] = useState<string>('');
    const [tasks, setTasks] = useState<Task[]>([]);
    const [plans, setPlans] = useState<Plan[]>([]);
    const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);

    useEffect(() => {
        if (isAuthenticated) {
            fetchPlans();
        }
    }, [isAuthenticated]);

    const fetchPlans = async () => {
        try {
            const response = await client.get('/plans/');
            if (response.status !== 200) {
                throw new Error('Failed to fetch plans');
            }
            setPlans(response.data);
        } catch (error) {
            console.error('Error fetching plans:', error);
        }
    };

    const fetchTasks = async (planId: number) => {
        try {
            const response = await axios.get(`/list?plan_id=${planId}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            // Verdt å merke at status 200-299 indikere ok respons
            if (response.status >= 200 && response.status < 300) {
                const data = response.data;
                setTasks(data);
            } else {
                throw new Error('Failed to fetch tasks');
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const handlePlanChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedId = parseInt(event.target.value);
        setSelectedPlanId(selectedId);
        if (selectedId) {
            fetchTasks(selectedId);
        }
    };

    const addTask = async () => {
        if (taskInput.trim() !== '') {
            try {
                const response = await axios.post('/task/', {
                    description: taskInput.trim(),
                    plan: selectedPlanId,
                    completed: false,
                }, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (response.status >= 200 && response.status < 300) {
                    setTaskInput('');
                    if (selectedPlanId) {
                        fetchTasks(selectedPlanId); // Refresh tasks after adding a new one
                    }
                } else {
                    throw new Error('Failed to add task');
                }
            } catch (error) {
                console.error('Error adding task:', error);
            }
        }
    };
    // må endre slik at æ kan slett tasks, e feil med måten æ velge spesifikk task, sjekke serializer/views //
    const deleteTask = async (taskId: number) => {
        try {
            const response = await axios.delete(`/delete/${selectedPlanId}/${taskId}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.status >= 200 && response.status < 300) {
                if (selectedPlanId) { fetchTasks(selectedPlanId); }
            } else {
                throw new Error('Failed to delete task');
            }
        } catch (error) {
            console.error('Error delete task:', error);
        }
    };

    const deletePlan = async () => {
        try {
            const response = await axios.delete(`/delete/${selectedPlanId}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.status >= 200 && response.status < 300) {
               // Refresh the plans list after deleting the plan
            fetchPlans(); 
            } else {
                throw new Error('Failed to delete task');
            }
        } catch (error) {
            console.error('Error delete task:', error);
        }
    };



    if (isAuthenticated) {
        return (
            <div>
                <h1>Your Plans  </h1>
                <Link to="/create/">
                    {/* Knappen her linke til nettsia for å lag ny plan, tenke
                    vi har laging og adding av folk der? */}
                <button className="plancreator" onClick={addTask}>Create Plan</button>
            </Link>
                <>
                    <div>
                        <select onChange={handlePlanChange}>
                            <option value="">Select a plan</option>
                            {plans.map((plan) => (
                                <option key={plan.id} value={plan.id}>{plan.name}</option>
                            ))}
                        </select>
                        <button className='deleteplan' onClick={deletePlan}>Delete plan</button>
                    </div>
                    <div>
                        <input
                            type="text"
                            value={taskInput}
                            onChange={(e) => setTaskInput(e.target.value)}
                            placeholder="Enter your task"
                        />
                    </div>
                    <button className='taskadder' onClick={addTask}>Add Task</button>            
                    <ul className="list-group custom">
                        {tasks.map((task) => (
                            <li key={task.id} className="list-group-item custom-item">{task.description}<button onClick={() => deleteTask(task.id)} className="btn btn-danger">Delete</button></li>
                        ))}
                    </ul>
                </>
            </div>
        )
    }
    return (
        <div>
            <Link to="/signup/">
                <button>Create user for access</button>
            </Link>
        </div>
    );
};

export default App;
