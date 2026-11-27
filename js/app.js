//import { db } from './services/01-config.js';

import { listarTareas } from './services/02-tareas.js';

const tareas = await listarTareas();
console.log("Tareas:", tareas);