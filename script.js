document.getElementById("modoOscuroBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function buscar() {
  const texto = document.querySelector(".search-bar input").value;
  if (texto.trim() !== "") {
    window.open(`https://www.google.com/search?q=${encodeURIComponent(texto)}`, "_blank");
  }
}
