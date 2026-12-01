function cerrarToast(toast) {
    toast.classList.add("toast-salida");
    toast.addEventListener("transitionend", () => toast.remove(), { once: true });
}



export function mostrarToast(mensaje, tipo = 'ok') {
    let caja = document.getElementById('toasts');

    if (!caja) {
        caja = document.createElement('div');
        caja.id = 'toasts';
        document.body.appendChild(caja);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${tipo}`;
    toast.textContent = mensaje;
    toast.addEventListener("click", () => cerrarToast(toast));
    caja.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
} 