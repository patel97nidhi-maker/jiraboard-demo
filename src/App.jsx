import React, { useEffect, useState } from "react";
import "./app.css";
import TaskForm from "./components/TaskForm/TaskForm";
import TaskColumn from "./components/TaskColumn/TaskColumn";
import closedIcon from "./assets/check.png";

const existingTasks = localStorage.getItem("tasks");
console.log("existingTasks", JSON.parse(existingTasks));

const App = () => {
  const [tasks, setTasks] = useState(JSON.parse(existingTasks) || []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  console.log(tasks);

  const [activeCard, setActiveCard] = useState(null);

  const onDrop = (status, position) => {
    console.log(
      `${activeCard} is going to place into ${status} and at the position ${position}`
    );
    if (activeCard == null || activeCard == undefined) return;
    const tasktoMove = tasks[activeCard];
    console.log(activeCard);
    const updatedTasks = tasks.filter((task, index) => index !== activeCard);
    updatedTasks.splice(position, 0, {
      ...tasktoMove,
      status: status,
    });
    setTasks(updatedTasks);
  };

  const handleDelete = (taskIndex) => {
    const newTaks = tasks.filter((task, index) => index !== taskIndex);
    setTasks(newTaks);
  };
  return (
    <div className="app">
      <h1 style={{ textAlign: "center", margin: "50px" }}>Jira Board</h1>
      <TaskForm setTasks={setTasks} />
      <main className="app_main">
        <TaskColumn
          title="Ready for Development"
          tasks={tasks}
          status="Ready for Development"
          handleDelete={handleDelete}
          setActiveCard={setActiveCard}
          onDrop={onDrop}
        />
        <TaskColumn
          title="In Progress"
          tasks={tasks}
          status="In Progress"
          handleDelete={handleDelete}
          setActiveCard={setActiveCard}
          onDrop={onDrop}
        />
        <TaskColumn
          title="Ready for Test"
          tasks={tasks}
          status="Ready for Test"
          handleDelete={handleDelete}
          setActiveCard={setActiveCard}
          onDrop={onDrop}
        />
        <TaskColumn
          title="Closed"
          icon={closedIcon}
          tasks={tasks}
          status="Closed"
          handleDelete={handleDelete}
          setActiveCard={setActiveCard}
          onDrop={onDrop}
        />
      </main>
      {/* <h2>ActiveCard : {activeCard}</h2> */}
    </div>
  );
};

export default App;
