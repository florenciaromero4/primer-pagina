const boton = document.getElementById("boton");
const texto = document.getElementById("texto");

boton.addEventListener("click", () => {
    texto.textContent = "¡Hiciste clic en el botón! 🚀";
});