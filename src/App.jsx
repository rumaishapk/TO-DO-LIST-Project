import React, { useState, useEffect } from "react";
import Task from "./components/Task";

function getInitValues() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks"));
  console.log("getting from localstorage");

  return savedTasks || [];
}

const App = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(getInitValues() || []);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPosition, setEditingPosition] = useState();
  const [filter, setFilter] = useState("all");

  function addTask(name) {
    if (name.trim()==="")return;
    setTasks((prevTasks) => {
      return [...prevTasks, { name, completed: false }];
    });
    setTask("");
  }
  function deleteTask(tempTask, task) {
    console.log("delete task", tempTask);

    console.log(JSON.stringify(tasks));

    setTasks((prev) =>
      prev.filter((eachTaskInTasks) => {
        console.log(
          "eachTaskInTasks",
          eachTaskInTasks,
          ":",
          "tempTask",
          tempTask
        );

        if (eachTaskInTasks.name !== task.name) {
          return eachTaskInTasks;
        }
      })
    );

    console.log(JSON.stringify(tasks));
  }
  function setValueForEditTask(id, task) {
    console.log({ task });
    setTask(task.name);
    setIsEditing(true);
    setEditingPosition(id);
  }

  function editTask(name) {
    console.log(task);
    console.log(editingPosition);

    setTasks((prev) =>
      prev.map((eachTaskInTasks, indexOfEachTaskInTasks) => {
        console.log("eachTaskInTasks", eachTaskInTasks);
        console.log("indexOfEachTaskInTasks", indexOfEachTaskInTasks);
        if (indexOfEachTaskInTasks == editingPosition) {
          eachTaskInTasks.name = name;
        }

        return eachTaskInTasks;
      })
    );
  }

  useEffect(() => {
    if (tasks) {
      const serializedItems = JSON.stringify(tasks);
      console.log("saving to localstorzage");

      localStorage.setItem("tasks", serializedItems);
    }
  }, [tasks]);

  function clearAll() {
    const clearedTasks = tasks.filter((task) => {
      return !task.completed;
    });
    setTasks(clearedTasks);
  }
  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((task, index) =>
        index === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  return (
    <div className="app">
      <h1>To-Do List</h1>
      <div className="filter">
      <button className={filter=="all" ? "color":"filters"}onClick={() => setFilter("all")}>All</button>
      <button className={filter=="complete" ? "color":"filters"}onClick={() => setFilter("complete")}>Complete</button>
      <button className={filter=="incomplete" ? "color":"filters"}onClick={() => setFilter("incomplete")}>Incomplete</button>
     {filter=="complete" &&<button className="clear-btn" onClick={clearAll}>Clear All</button>}
</div>
      
<div className="task-list">
      {tasks &&
        tasks
          .filter((task) => {
            if (filter === "complete") return task.completed;
            if (filter === "incomplete") return !task.completed;
            return true;
          })
          .map((task, index) => (
            <Task
              task={task}
              key={index}
              id={index}
              onDelete={deleteTask}
              onEdit={setValueForEditTask}
              onToggle={toggleComplete}
            />
          ))}
</div>
<div className="input-section">
      <input
        onChange={(event) => setTask(event.target.value)}
        type="text"
        placeholder="enter your task"
        value={task}
      />
      <button onClick={() => (isEditing ? editTask(task) : addTask(task))}>
        {isEditing ? "update" : "add"}
      </button>
      </div>
    </div>
  );
};
export default App;
