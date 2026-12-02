import { editarTarea } from "../services/02-tareas.js";
import { mostrarTareas } from "./01-listar.js";
import { mostrarToast } from "../services/03-toast.js";
import { estado } from "../core/app-state.js";

const contenedor = document.getElementById("lista-tareas");

export function iniciarEditar() {
    contenedor.addEventListener("click", async (e) => {
        const elemento = e.target.closest("[data-accion]");
        if (!elemento) return;

        const id = Number(elemento.dataset.id);
        const accion = elemento.dataset.accion;

        try{
            if (accion === "completar") {
                const completada = elemento.checked;
                await editarTarea(id, { completada });
                await mostrarTareas();
                mostrarToast(
                    completada
                    ? "Tarea marcada como completada"
                    : "Tarea marcada como pendiente"
                );
            }

            if (accion === "editar") {
                estado.editandoId = id;
                await mostrarTareas();
            }
            if (accion === "cancelar") {
                estado.editandoId = null;
                await mostrarTareas();
            }
            if (accion === "guardar") {
                const campo = elemento.closest("li").querySelector(".input-editar");
                const nuevoTitulo = campo.value.trim();
                if (!nuevoTitulo) return;

                await editarTarea(id, { titulo: nuevoTitulo });
                estado.editandoId = null;
                await mostrarTareas();
                mostrarToast("Titulo actualizado correctamente");
            }
        }catch(error){
            console.error("Error al editar la tarea:", error);
            mostrarToast("Error al editar la tarea", "error");
        }
    });

    contenedor.addEventListener("keydown", (e) => {
        if (!e.target.classList.contains("input-editar")) return;

        const li = e.target.closest("li");
        if (e.key === "Enter") li.querySelector("[data-accion='guardar']").click();
        if (e.key === "Escape") li.querySelector("[data-accion='cancelar']").click();
    });
}