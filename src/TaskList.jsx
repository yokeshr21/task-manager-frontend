import { useEffect, useState } from "react";

function TaskList({ tasks, onRemove}) {
   return (
    <ul style={{ margin: "20px", paddingLeft: "40px" }}>
      {tasks.length === 0 ? (
        <li>No tasks yet</li>
      ) : (
        tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button
              onClick={() => onRemove(index)} 
              style={{
                marginLeft: "10px",
                color: "white",
                background: "red",
                border: "none",
                padding: "3px 6px",
                borderRadius: "4px"
              }}
            >
              Remove
            </button>
          </li>
        ))
      )}
    </ul>
  );
}

export default TaskList;