// Seleccionar por id
const titulo    = document.getElementById("titulo");
const btnCambiar = document.getElementById("btnCambiar");

// Array con titulos y colores
const titulos = [
  { texto: "¡Bienvenido al DOM!",      color: "#e94560" },
  { texto: "JavaScript es genial!",    color: "#2ecc71" },
  { texto: "Seguimos aprendiendo!",    color: "#f1c40f" },
  { texto: "El DOM es poderoso!",      color: "#3498db" },
  { texto: "Ya casi termina el TP!",   color: "#9b59b6" }
];

// Variable que recuerda en que titulo estamos
let indice = 0;

// Al hacer clic en el boton
btnCambiar.addEventListener("click", function () {

  // Modificar el texto visible
  titulo.textContent = titulos[indice].texto;

  // Cambiar el color segun el titulo
  titulo.style.color = titulos[indice].color;

  // Pasar al siguiente titulo
  indice = indice + 1;

  // Si llego al ultimo vuelve al primero
  if (indice === titulos.length) {
    indice = 0;
  }

});