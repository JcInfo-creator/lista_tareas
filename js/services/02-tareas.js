import { db } from "./01-config.js";

export async function listarTareas() {
    const { data, error } = await db
        .from("tareas")
        .select("*")
        .order("creada_en", { ascending: false });
    
    if (error) throw error;
    return data;
}

export async function agregarTarea(titulo) {
    const { data, error } = await db
        .from("tareas")
        .insert([{ titulo }])
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function editarTarea(id, cambios) {
    const { data, error } = await db
        .from("tareas")
        .update(cambios)
        .eq("id", id)
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function eliminarTarea(id) {
    const { data, error } = await db
        .from("tareas")
        .delete()
        .eq("id", id)
        

    if (error) throw error;
    return data;
}