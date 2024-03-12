import React, { useState } from 'react';
import { useAuthFunctions } from "../../utils/authentication_utils";
import { Link } from 'react-router-dom';




interface Task {
    id: number;
    text: string;
}

const App: React.FC = () => {
    const {
        isAuthenticated,
    } = useAuthFunctions();
    const [taskInput, setTaskInput] = useState<string>('');
    const [tasks, setTasks] = useState<Task[]>([]);

    const addTask = () => {
        if (taskInput.trim() !== '') {
            const newTask: Task = {
                id: Date.now(),
                text: taskInput.trim(),
            };

            setTasks((prevTasks) => [...prevTasks, newTask]);
            setTaskInput('');
        }
    };

    if (isAuthenticated) {
        return (
            <div>
                <h1>Planner</h1>

                <div>
                    <input
                        type="text"
                        value={taskInput}
                        onChange={(e) => setTaskInput(e.target.value)}
                        placeholder="Enter your task"
                    />
                    <button onClick={addTask}>Add Task</button>
                </div>

                <ul>
                    {tasks.map((task) => (
                        <li key={task.id}>{task.text}</li>
                    ))}
                </ul>
            </div>
        );
    };
    return (<div><Link to="/signup">
    <button>Create user for access</button>
  </Link></div>)
}

export default App;