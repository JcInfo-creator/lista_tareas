import { listarTareas } from "../services/02-tareas.js";

const contenedor = document.getElementById("lista-tareas");

export async function mostrarTareas()  {
    const tareas = await listarTareas();

    contenedor.innerHTML = "";

    tareas.forEach((tarea) => {
        const li = document.createElement("li");

        //agregar boton de eliminar
        const span = document.createElement("span");
        span.textContent = tarea.titulo;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.dataset.id = tarea.id;
        btnEliminar.dataset.action = "eliminar";

        li.append(span, " ", btnEliminar);
        contenedor.appendChild(li);
    });
}