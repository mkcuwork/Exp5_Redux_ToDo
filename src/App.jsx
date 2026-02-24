import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, deleteTask } from "./todoSlice";

function App() {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending");

  const dispatch = useDispatch();
  const tasks = useSelector(function (state) {
    return state.todos;
  });

  function handleAdd() {
    if (title === "") return;

    dispatch(
      addTask({
        id: Date.now(),
        title: title,
        status: status
      })
    );

    setTitle("");
  }

  return (
    <div>
      <h2>Redux Todo List</h2>

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={function (e) {
          setTitle(e.target.value);
        }}
      />

      <select
        value={status}
        onChange={function (e) {
          setStatus(e.target.value);
        }}
      >
        <option value="pending">pending</option>
        <option value="done">done</option>
      </select>

      <button onClick={handleAdd}>Add Task</button>

      <ul>
        {tasks.map(function (task) {
          return (
            <li key={task.id}>
              {task.title} - {task.status}
              <button
                onClick={function () {
                  dispatch(deleteTask(task.id));
                }}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;