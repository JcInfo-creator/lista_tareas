import { estado } from "../core/app-state.js";
import { mostrarTareas } from "./01-listar.js";

const input = document.getElementById("input-buscar");

export function iniciarBuscador() {
    input.addEventListener("input", async () => {
        estado.busqueda = input.value;
        await mostrarTareas();
    });
}