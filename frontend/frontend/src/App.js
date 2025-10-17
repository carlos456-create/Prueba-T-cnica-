import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";

const API_URL = "http://127.0.0.1:8000/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("Error al obtener tareas:", error);
    }
  };

  const handleSubmit = async (task) => {
    try {
      if (task.id) {
        // Actualizar
        await fetch(`${API_URL}/${task.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(task),
        });
      } else {
        // Crear nueva tarea
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: task.title,
            description: task.description,
          }),
        });
      }
      setTaskToEdit(null);
      fetchTasks();
    } catch (error) {
      console.error("Error al guardar la tarea:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchTasks();
    } catch (error) {
      console.error("Error al eliminar la tarea:", error);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>Mis Tareas</h1>
      <TaskForm
        onSubmit={handleSubmit}
        taskToEdit={taskToEdit}
        onCancel={() => setTaskToEdit(null)}
      />
      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Título</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Creada el</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.description}</td>
              <td>{t.status}</td>
              <td>{new Date(t.createdAt).toLocaleString()}</td>
              <td>
                <button onClick={() => setTaskToEdit(t)}>Editar</button>
                <button onClick={() => handleDelete(t.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
