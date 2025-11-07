import React from "react";
import "./taskcolumn.css";
import TaskCard from "../TaskCard/TaskCard";
import DropArea from "../DropArea/DropArea";
const TaskColumn = (props) => {
  const { title, status, tasks, icon, handleDelete, setActiveCard, onDrop } =
    props;
  return (
    <>
      <section className="task_column">
        <h2 className="task_column_heading">
          <img src={icon} alt="" className="task_column_icon" />
          {title}
        </h2>
        <DropArea onDrop={() => onDrop(status, 0)} />
        {tasks.map(
          (task, index) =>
            task.status === status && (
              <React.Fragment key={index}>
                <TaskCard
                  title={task.task}
                  tags={task.tags}
                  handleDelete={handleDelete}
                  index={index}
                  setActiveCard={setActiveCard}
                />
                <DropArea onDrop={() => onDrop(status, index + 1)} />
              </React.Fragment>
            )
        )}
      </section>
    </>
  );
};

export default TaskColumn;
