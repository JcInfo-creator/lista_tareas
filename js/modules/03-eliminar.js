import { eliminarTarea } from "../services/02-tareas.js";
import { mostrarTareas } from "./01-listar.js";
import { mostrarToast } from "../services/03-toast.js";

const contenedor = document.getElementById("lista-tareas");

export function iniciarEliminar() {
    contenedor.addEventListener("click", async (e) => {
        const boton = e.target.closest("button");

        if (!boton || boton.dataset.accion !== "eliminar") return;

        const id = Number(boton.dataset.id);

        const confirmar = confirm(`¿Estás seguro de que deseas eliminar la tarea: "${boton.dataset.titulo}"?`);
        if (!confirmar) return;

        try {
            await eliminarTarea(id);
            await mostrarTareas();
            mostrarToast("Tarea eliminada correctamente");
        } catch (error) {
            console.error("Error al eliminar la tarea:", error);
            mostrarToast("Error al eliminar la tarea", "error");
        }
    });
}