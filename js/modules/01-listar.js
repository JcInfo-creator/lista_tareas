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
        //crear elemento li para cada tarea
        const li = document.createElement("li");


        //crear checkbox para marcar como completada
        const ckeck = document.createElement("input");
        ckeck.type = "checkbox";
        ckeck.checked = tarea.completada;
        ckeck.dataset.id = tarea.id;
        ckeck.dataset.accion = "completar";

        //si la tarea esta en modo de edicion, mostrar input y botones de guardar y cancelar
        if (estado.editandoId === tarea.id) {
            const inputEditar = document.createElement("input");
            inputEditar.type = "text";
            inputEditar.value = tarea.titulo;
            inputEditar.className = "input-editar";

            const btnGuardar = document.createElement("button");
            btnGuardar.textContent = "Guardar";
            btnGuardar.dataset.id = tarea.id;
            btnGuardar.dataset.accion = "guardar";

            const btnCancelar = document.createElement("button");
            btnCancelar.textContent = "Cancelar";
            btnCancelar.dataset.id = tarea.id;
            btnCancelar.dataset.accion = "cancelar";

            li.append(check, " ", inputEditar, " ", btnGuardar, " ", btnCancelar);
            contenedor.appendChild(li);
            inputEditar.focus();
            return;
        }

        //crear span con el titulo de la tarea
        const span = document.createElement("span");
        span.textContent = tarea.titulo;
        if (tarea.completada) span.style.textDecoration = "line-through";

        //crear boton de editar
        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.dataset.id = tarea.id;
        btnEditar.dataset.accion = "editar";
        btnEditar.dataset.titulo = tarea.titulo;


        //crear boton de eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.dataset.id = tarea.id;
        btnEliminar.dataset.accion = "eliminar";
        btnEliminar.dataset.titulo = tarea.titulo;

        //agregar elementos al li y luego al contenedor
        li.append(ckeck, " ", span, " ", btnEditar, " ", btnEliminar);
        contenedor.appendChild(li);
    });
}