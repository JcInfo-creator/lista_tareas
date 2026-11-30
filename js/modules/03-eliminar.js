import { eliminarTarea } from "../services/02-tareas.js";
import { mostrarTareas } from "./01-listar.js";

const contenedor = document.getElementById("lista-tareas");

export function iniciarEliminar() {
    contenedor.addEventListener("click", async (e) => {
        const boton = e.target.closest("button");

        if (!boton || boton.dataset.action !== "eliminar") return;

        const id = Number(boton.dataset.id);

        try {
            await eliminarTarea(id);
            await mostrarTareas();
        } catch (error) {
            console.error("Error al eliminar la tarea:", error);
        }
    });
}