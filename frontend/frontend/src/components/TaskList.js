import React from "react";

export default function TaskList({ tasks, onDelete, onEdit }) {
  if (!tasks.length) return <p>No hay tareas aún.</p>;

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id} style={{ marginBottom: "10px" }}>
          <strong>{task.title}</strong> - {task.description || "Sin descripción"}
          <button
            onClick={() => onEdit(task)}
            style={{ marginLeft: "10px" }}
          >
            Editar
          </button>
          <button
            onClick={() => onDelete(task.id)}
            style={{ marginLeft: "5px" }}
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
}
