// Seleccionar por id
const cuadrado    = document.getElementById("cuadrado");
const btnRojo     = document.getElementById("btnRojo");
const btnAmarillo = document.getElementById("btnAmarillo");
const btnVerde    = document.getElementById("btnVerde");

// Clic en Rojo
btnRojo.addEventListener("click", function () {
  // Cambiar color de fondo del cuadrado
  cuadrado.style.backgroundColor = "#e74c3c";
  // Cambiar el icono visible dentro del cuadrado
  cuadrado.textContent = "🔴";
  // Agregar sombra del color correspondiente
  cuadrado.style.boxShadow = "0 0 60px rgba(231, 76, 60, 0.9)";
});

// Clic en Amarillo
btnAmarillo.addEventListener("click", function () {
  // Cambiar color de fondo del cuadrado
  cuadrado.style.backgroundColor = "#f1c40f";
  // Cambiar el icono visible dentro del cuadrado
  cuadrado.textContent = "🟡";
  // Agregar sombra del color correspondiente
  cuadrado.style.boxShadow = "0 0 60px rgba(241, 196, 15, 0.9)";
});

// Clic en Verde
btnVerde.addEventListener("click", function () {
  // Cambiar color de fondo del cuadrado
  cuadrado.style.backgroundColor = "#2ecc71";
  // Cambiar el icono visible dentro del cuadrado
  cuadrado.textContent = "🟢";
  // Agregar sombra del color correspondiente
  cuadrado.style.boxShadow = "0 0 60px rgba(46, 204, 113, 0.9)";
});