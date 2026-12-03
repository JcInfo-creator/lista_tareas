//import { db } from './services/01-config.js';

//import { mostrarTareas } from './modules/01-listar.js';
import { iniciarAgregar } from './modules/02-agregar.js';
import { iniciarEliminar } from './modules/03-eliminar.js';
import { iniciarEditar } from './modules/04-editar.js';
import { iniciarFiltros } from './modules/05-filtros.js';
import { iniciarBuscador } from "./modules/06-buscador.js";
import { iniciarAuth } from "./modules/07-auth.js";

//mostrarTareas();
iniciarAgregar();
iniciarEliminar();
iniciarEditar();
iniciarFiltros();
iniciarBuscador();
iniciarAuth();