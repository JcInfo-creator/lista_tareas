import { estado } from "../core/app-state.js";
import { mostrarTareas } from "./01-listar.js";

const contenedor = document.getElementById("filtros");

export function iniciarFiltros() {
    contenedor.addEventListener("click", async (e) => {
        const boton = e.target.closest("button");
        if (!boton) return;

        estado.filtro = boton.dataset.filtro;

        contenedor.querySelectorAll("button").forEach((b) => {
            b.classList.toggle("activo", b === boton);
        });

        await mostrarTareas();
    });
}