import { registrar, iniciarSesion, cerrarSesion, alCambiarSesion } from "../services/04-auth.js";
import { mostrarToast } from "../services/03-toast.js";
import { mostrarTareas } from "./01-listar.js";

const vistaAuth = document.getElementById("vista-auth");
const vistaApp = document.getElementById("vista-app");
const form = document.getElementById("form-auth");
const inputEmail = document.getElementById("auth-email");
const inputPassword = document.getElementById("auth-password");
const btnRegistro = document.getElementById("btn-registro");
const btnSalir = document.getElementById("btn-salir");
const textoUsuario = document.getElementById("usuario-email");

function mostrarVista(sesion) {
  const hayUsuario = Boolean(sesion);

  vistaAuth.hidden = hayUsuario;
  vistaApp.hidden = !hayUsuario;

  if (hayUsuario) {
    textoUsuario.textContent = sesion.user.email;
    setTimeout(mostrarTareas, 0);
  }
}

export function iniciarAuth() {
  alCambiarSesion(mostrarVista);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      await iniciarSesion(inputEmail.value.trim(), inputPassword.value);
      form.reset();
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      mostrarToast("Correo o contraseña incorrectos", "error");
    }
  });

  btnRegistro.addEventListener("click", async () => {
    if (!form.reportValidity()) return;

    try {
      await registrar(inputEmail.value.trim(), inputPassword.value);
      mostrarToast("Cuenta creada correctamente");
      form.reset();
    } catch (error) {
      console.error("Error al crear la cuenta:", error);
      mostrarToast("No se pudo crear la cuenta", "error");
    }
  });

  btnSalir.addEventListener("click", async () => {
    try {
      await cerrarSesion();
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      mostrarToast("No se pudo cerrar la sesión", "error");
    }
  });
}