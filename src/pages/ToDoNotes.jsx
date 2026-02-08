import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ToDoNotes.css";

function ToDoNotes() {
  const navigate = useNavigate();
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [idCounter, setIdCounter] = useState(1);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        id: idCounter,
        text: task,
        completed: false,
      },
    ]);

    setIdCounter(idCounter + 1);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Todo Notes tracking App</h2>

        <div className="todo-input">
          <input
            type="text"
            name="task"
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()} 
          />
        </div>
        
        <button 
          style={{ 
            width: '100%', 
            marginTop: '10px', 
            backgroundColor: '#4285f4', 
            color: 'white', 
            border: 'none', 
            padding: '12px', 
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }} 
          onClick={addTask}
        >
          Add
        </button>

        {/* Updated Task List with Grid Support */}
        <div className="task-list">
          {tasks.map((t) => (
            <div key={t.id} className="todo-item">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(t.id)}
              />
              <span className={`todo-text ${t.completed ? "completed" : ""}`}>
                {t.text}
              </span>
              <button className="delete-btn" onClick={() => deleteTask(t.id)}>
                🗑️
              </button>
            </div>
          ))}
        </div>

        {tasks.length > 0 && (
          <button className="clear-btn" onClick={() => setTasks([])}>
            Clear All
          </button>
        )}
        
        <button 
          className="btn-secondary" 
          onClick={() => navigate("/expensetracker")}
        >
          Go To Expense Tracker
        </button>
      </div>
    </div>
  );
}

export default ToDoNotes;