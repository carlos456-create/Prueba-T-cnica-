import React, { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, taskToEdit, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // No enviar id si es nueva tarea
    onSubmit({ title, description, id: taskToEdit ? taskToEdit.id : undefined });
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">{taskToEdit ? "Actualizar" : "Agregar"} tarea</button>
      {taskToEdit && <button type="button" onClick={onCancel}>Cancelar</button>}
    </form>
  );
}
