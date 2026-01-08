import React, { useState } from "react";

const Task = ({ task, id, onDelete, onEdit, onToggle }) => {
  function handleChange() {
    task.completed === true
      ? (task.completed = false)
      : (task.completed = true);
  }

  return (
    <div>
      <div className="heading"></div>
      <div className="container">
        <div className="task-container">
          <div className="right">
            {/* <input onChange={() => onToggle(id)} type="checkbox" /> */}
            <p onClick={() => onToggle(id)}  style={{ textDecoration: task.completed ? "line-through" : ""}}>
              {id + 1}.{task.name}
            </p>

            {/* <p className={task.completed ? "completed" : ""}>
              
            </p> */}
          </div>
          <div className="left">
            <button className="editbutton"
              onClick={() => {
                onEdit(id, task);
              }}
            >
              {" "}
              ✎
            </button>

            <button className="deletebutton"
              onClick={() => {
                onDelete(id, task);
              }}
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Task;
