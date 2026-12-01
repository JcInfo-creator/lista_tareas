import { agregarTarea } from "../services/02-tareas.js";
import { mostrarTareas } from "./01-listar.js";
import { mostrarToast } from "../services/03-toast.js";

const form = document.getElementById("form-tarea");
const input = document.getElementById("input-titulo");

export function iniciarAgregar() {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = input.value.trim();
    if (!titulo) return;

    try {
      await agregarTarea(titulo);
      input.value = "";
      await mostrarTareas();
      mostrarToast("Tarea agregada correctamente", "success");
    } catch (error) {
      console.error("Error al agregar la tarea:", error);
      mostrarToast("Error al agregar la tarea", "error");
    }
  });
}
