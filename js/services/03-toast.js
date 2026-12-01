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
    caja.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
} 