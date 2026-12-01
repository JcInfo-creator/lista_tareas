import { listarTareas } from "../services/02-tareas.js";
import { estado } from "../core/app-state.js";

const contenedor = document.getElementById("lista-tareas");

export async function mostrarTareas()  {
    const tareas = await listarTareas();

    contenedor.innerHTML = "";

    const texto = estado.busqueda.trim().toLowerCase();

    const visibles = tareas.filter((tarea) => {
        if (estado.filtro === "pendientes" && tarea.completada) return false;
        if (estado.filtro === "completadas" && !tarea.completada) return false;
        return tarea.titulo.toLowerCase().includes(texto);
    });


    visibles.forEach((tarea) => {
        const li = document.createElement("li");

        const ckeck = document.createElement("input");
        ckeck.type = "checkbox";
        ckeck.checked = tarea.completada;
        ckeck.dataset.id = tarea.id;
        ckeck.dataset.accion = "completar";

        const span = document.createElement("span");
        span.textContent = tarea.titulo;
        if (tarea.completada) span.style.textDecoration = "line-through";

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.dataset.id = tarea.id;
        btnEditar.dataset.accion = "editar";
        btnEditar.dataset.titulo = tarea.titulo;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.dataset.id = tarea.id;
        btnEliminar.dataset.accion = "eliminar";
        btnEliminar.dataset.titulo = tarea.titulo;

        li.append(ckeck, " ", span, " ", btnEditar, " ", btnEliminar);
        contenedor.appendChild(li);
    });
}