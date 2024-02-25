// src/Checklist.tsx
import React, { useState } from 'react';
import './Checklist.css'; // Make sure the path matches where your CSS file is located

type ChecklistItem = {
  id: number;
  text: string;
  completed: boolean;
};

const Checklist: React.FC = () => {
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [newItemText, setNewItemText] = useState('');

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    const newItem: ChecklistItem = {
      id: items.length + 1,
      text: newItemText,
      completed: false,
    };
    setItems([...items, newItem]);
    setNewItemText('');
  };

  const toggleItemCompletion = (id: number) => {
    const updatedItems = items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setItems(updatedItems);
  };

  return (
    <div className="checklist">
      <h2>Checklist</h2>
      <form onSubmit={handleAddItem} className="checklist-form">
        <input
          type="text"
          className="checklist-input"
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          placeholder="Add a new item"
        />
        <button type="submit" className="checklist-add-btn">Add Item</button>
      </form>
      <ul className="checklist-items">
        {items.map((item) => (
          <li key={item.id} className={item.completed ? 'completed' : ''}>
            {item.text}
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleItemCompletion(item.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Checklist;
