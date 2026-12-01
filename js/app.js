//import { db } from './services/01-config.js';

import { mostrarTareas } from './modules/01-listar.js';
import { iniciarAgregar } from './modules/02-agregar.js';
import { iniciarEliminar } from './modules/03-eliminar.js';
import { iniciarEditar } from './modules/04-editar.js';

mostrarTareas();
iniciarAgregar();
iniciarEliminar();
iniciarEditar();