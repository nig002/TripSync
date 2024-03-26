import React, { useEffect, useState } from 'react';
import { useAuthFunctions } from "../../utils/authentication_utils";
import { Link } from 'react-router-dom';
import { client } from '../../utils/authentication_utils';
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
            const response = await client.get('/plans');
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
                    Authorization: `Token ${localStorage.getItem('token')}`,  //kan fjernes Tror æ, ikke testa enda
                },
            });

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
                const response = await axios.post('/task', {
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

    if (isAuthenticated) {
        return (
            <div>
                <h1>Planner</h1>

                <>
                    <div>
                        <select onChange={handlePlanChange}>
                            <option value="">Select a plan</option>
                            {plans.map((plan) => (
                                <option key={plan.id} value={plan.id}>{plan.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <input
                            type="text"
                            value={taskInput}
                            onChange={(e) => setTaskInput(e.target.value)}
                            placeholder="Enter your task"
                        />
                        <button onClick={addTask}>Add Task</button>
                    </div>

                    <ul className="list-group custom">
                        {tasks.map((task) => (
                            <li key={task.id} className="list-group-item custom-item">{task.description}</li>
                        ))}
                    </ul>
                </>
            </div>
        )
    }
    return (
        <div>
            <Link to="/signup">
                <button>Create user for access</button>
            </Link>
        </div>
    );
};

export default App;
