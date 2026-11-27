import { listarTareas } from "../services/02-tareas.js";

const contenedor = document.getElementById("lista-tareas");

export async function mostrarTareas()  {
    const tareas = await listarTareas();

    contenedor.innerHTML = "";

    tareas.forEach((tarea) => {
        const li = document.createElement("li");
        li.textContent = tarea.titulo;
        contenedor.appendChild(li);
    });
}