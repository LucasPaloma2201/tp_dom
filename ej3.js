// Seleccionar por id
const inputUsuario    = document.getElementById("usuario");
const inputContrasena = document.getElementById("contrasena");
const btnLogin        = document.getElementById("btnLogin");
const mensaje         = document.getElementById("mensaje");

// Limpiar mensaje cuando el usuario empieza a escribir
inputUsuario.addEventListener("input", function () {
  mensaje.textContent = "";
});

inputContrasena.addEventListener("input", function () {
  mensaje.textContent = "";
});

// Al hacer clic en Ingresar
btnLogin.addEventListener("click", function () {

  // Leer los valores ingresados
  const usuario    = inputUsuario.value.trim();
  const contrasena = inputContrasena.value.trim();

  // Validar campos vacios
  if (usuario === "" || contrasena === "") {
    mensaje.textContent = "⚠️ Completa todos los campos.";
    mensaje.style.color = "#f1c40f";
    return;
  }

  // Validar usuario y contrasena correctos
  if (usuario === "admin" && contrasena === "1234") {
    mensaje.textContent = "✅ Bienvenido, admin!";
    mensaje.style.color = "#2ecc71";

    // Limpiar los campos despues del login exitoso
    inputUsuario.value = "";
    inputContrasena.value = "";

  } else {
    mensaje.textContent = "❌ Credenciales incorrectas.";
    mensaje.style.color = "#e74c3c";
  }

});