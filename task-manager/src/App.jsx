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
import { useState } from "react";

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

  console.log(taskName);
};

  return (
    <div className="app">

      <h1>Student Task Manager</h1>

      <form onSubmit={addTask}>
      <input
        type="text"
        placeholder="Enter a task"
        value={taskName}
        onChange={(event) => setTaskName(event.target.value)}
      />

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

    </div>
  );
}

export default App;