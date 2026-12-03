import { db } from "./01-config.js";

export async function registrar(email, password) {
    const { data, error } = await db.auth.signUp({ email, password });
    if (error) throw error;
    return data;
}

export async function iniciarSesion(email, password) {
    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
}

export async function cerrarSesion() {
    const { error } = await db.auth.signOut();
    if (error) throw error;
}

export function alCambiarSesion(callback) {
    return db.auth.onAuthStateChange((evento, sesion) => callback(sesion));
}