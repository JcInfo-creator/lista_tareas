import { editarTarea } from "../services/02-tareas.js";
import { mostrarTareas } from "./01-listar.js";

const contenedor = document.getElementById("lista-tareas");

export function iniciarEditar() {
    contenedor.addEventListener("click", async (e) => {
        const elemento = e.target.closest("[data-accion]");
        if (!elemento) return;

        const id = Number(elemento.dataset.id);
        const accion = elemento.dataset.accion;

        try{
            if (accion === "completar") {
                await editarTarea(id, { completada: elemento.checked });
                await mostrarTareas();
            }

            if (accion === "editar") {
                const nuevoTitulo = prompt("Editar Tarea:", elemento.dataset.titulo);
                if (nuevoTitulo === null || !nuevoTitulo.trim()) return;

                await editarTarea(id, { titulo: nuevoTitulo.trim() });
                await mostrarTareas();
            }
        }catch(error){
            console.error("Error al editar la tarea:", error);
        }
    })
}