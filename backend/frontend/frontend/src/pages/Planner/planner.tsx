import React, { useState } from 'react';

interface Task {
  id: number;
  text: string;
}

const App: React.FC = () => {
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

  return (
    <div>
      <h1>Task Manager</h1>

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

export default App;