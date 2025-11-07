import React from "react";
import "./taskcard.css";
import Tag from "../Tag/Tag";
import deleteIcon from "../../assets/delete.png";

const TaskCard = ({ title, tags, handleDelete, index, setActiveCard }) => {
  return (
    <>
      <article
        className="task_card"
        draggable
        onDragStart={() => {
          setActiveCard(index);
        }}
        onDragEnd={() => {
          setActiveCard(null);
        }}
      >
        <p className="task_text">{title}</p>
        <div className="task_card_bottom_line">
          <div className="task_card_tags">
            {/* <Tag tagName="DEV" />
            <Tag tagName="QA" /> */}
            {tags.map((tag, index) => (
              <Tag key={index} tagName={tag} selected />
            ))}
          </div>
          <div
            className="task_delete"
            onClick={() => {
              handleDelete(index);
            }}
          >
            <img src={deleteIcon} alt="" className="delete_icon" />
          </div>
        </div>
      </article>
    </>
  );
};

export default TaskCard;
