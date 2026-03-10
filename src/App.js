import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Load tasks from local storage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if(savedTasks){
      setTasks(savedTasks);
    }
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if(task.trim() === "") return;

    const newTask = {
      text: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((t,i)=> i !== index);
    setTasks(updated);
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className={darkMode ? "container dark" : "container"}>

      <div className="todo-card">

        <div className="header">
          <h1>Todo App</h1>

          <button onClick={()=>setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e)=>setTask(e.target.value)}
          />

          <button onClick={addTask}>Add</button>
        </div>

        <p className="counter">
          Completed {completedCount} / {tasks.length}
        </p>

        <ul>
          {tasks.map((t,index)=>(
            <li key={index} className={t.completed ? "completed" : ""}>

              <input
                type="checkbox"
                checked={t.completed}
                onChange={()=>toggleTask(index)}
              />

              <span>{t.text}</span>

              <button onClick={()=>deleteTask(index)}>Delete</button>

            </li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default App;