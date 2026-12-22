// import { useState } from "react";
// import "./App.css";

// function App() {

//   const [isCompleted, setIsCompleted] = useState(false);

//   return (
//     <div className="app">

//       <h1>Student Task Manager</h1>

//       <div className="task-card">

//         <h2 style={{ color: 'black' }}>Learn React</h2>

//         {isCompleted ? (
//           <p className="completed">Completed</p>
//         ) : (
//           <p className="pending">Pending</p>
//         )}

//         <button onClick={() => setIsCompleted(!isCompleted)}>
//           {isCompleted? "Mark as Pending": "Mark as Completed"}
//         </button>
        

//       </div>

//     </div>
//   );
// }

// export default App;

import "./App.css";
import { useState, useEffect, useRef } from "react";
import useCounter from "./hooks/useCounter";
import useTasks from "./hooks/useTasks";

function App() {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: "Learn React",
      completed: false
    },
    {
      id: 2,
      name: "Practice Python",
      completed: true
    },
    {
      id: 3,
      name: "Study Java",
      completed: false
    },
    {
      id: 4,
      name: "Complete Assignment",
      completed: true
    }
  ]);

  const [taskName, setTaskName] = useState("");

  useEffect(() => {
  document.title = "Student Task Manager";
}, []);

useEffect(() => {
  console.log("Tasks updated:", tasks);
}, [tasks]);

  function toggleStatus(id) {
  setTasks(prevTasks =>
    prevTasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
}

function deleteTask(id) {
              setTasks(prevTasks =>
                prevTasks.filter(task => task.id !== id)
            );
          }

  const addTask = (event) => {
  event.preventDefault();

  if (taskName.trim() === "") {
    setError("Task name cannot be empty.");
    return;
  }

  if (taskName.trim().length < 3) {
    setError("Task name must contain at least 3 characters.");
    return;
  }

  if (taskName.trim().length > 100) {
    setError("Task name cannot exceed 100 characters.");
    return;
  }

  setError("");

  const newTask = {
  id: Date.now(),
  name: taskName.trim(),
  completed: false
};

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask
    ]);

    setTaskName("");
};

const [error, setError] = useState("");

const { count, increment, decrement } = useCounter();
const inputRef = useRef(null);
const [seconds, setSeconds] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setSeconds((previous) => previous + 1);
  }, 1000);

  return () => {
    clearInterval(timer);
  };
}, []);


  return (
    <div className="app">

      <h1>Student Task Manager</h1>

      <p>Session Time: {seconds} seconds</p>
      <form onSubmit={addTask}>
      <input className={error ? "task-input input-error" : "task-input"}
      ref={inputRef}
        type="text"
        placeholder="Enter a task"
        value={taskName}
        onChange={(event) =>{ setTaskName(event.target.value),setError("");
        inputRef.current.focus();
        }
        
      }
        
      />
      {error && (
        <p className="error-message">
        {error}
        </p>
      )}

      <button type="submit" className="add-btn">Add Task</button>
      </form>

      {/* {tasks.map(task => (
        <div className="task-card" key={task.id}>

          <h2>{task.name}</h2>

          {task.completed ? (
            <p className="completed">Completed</p>
          ) : (
            <p className="pending">Pending</p>
          )}

          <button onClick={() => toggleStatus(task.id)}>
            {task.completed
              ? "Mark as Pending"
              : "Mark as Completed"}
          </button>

          <button onClick={() => deleteTask(task.id)}>
              Delete
          </button>

        </div>
      ))} */}

      {tasks.map(task => (
  <div className="task-card" key={task.id}>

    <h2>{task.name}</h2>

    <p className={task.completed ? "completed" : "pending"}>
      {task.completed ? "Completed" : "Pending"}
    </p>

    <div className="card-actions">
      <button
        className="status-btn"
        onClick={() => toggleStatus(task.id)}
      >
        {task.completed ? "Mark as Pending" : "Mark as Completed"}
      </button>

      <button 
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>

  </div>
))}

 <div>
      <h2>{count}</h2>

      <button onClick={increment} className="increase_count">Increase</button>

      <button onClick={decrement} className="decrease_count">Decrease</button>
    </div>

  </div>

    
  );
}

export default App;