// Seleccionar por id
const inputNombre = document.getElementById("inputNombre");
const preview     = document.getElementById("preview");

// Escuchar el evento input en tiempo real
inputNombre.addEventListener("input", function () {

  // Si el campo esta vacio mostrar mensaje default
  if (inputNombre.value === "") {
    preview.textContent = "Escribi tu nombre arriba.";
    preview.style.color = "#aaa";
    return;
  }

  // Mostrar el saludo con el nombre ingresado
  preview.textContent = "👋 Hola, " + inputNombre.value + "! Bienvenido!";
  preview.style.color = "#e94560";

});