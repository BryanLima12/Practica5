const albumView = document.getElementById("album-view");
const modalView = document.getElementById("modal-view");

// Verifica si PHOTO_LIST existe
if (typeof PHOTO_LIST === "undefined") {
  console.error("❌ ERROR: PHOTO_LIST no está definido. Revisa foto-list.js");
} else {
  // Cargar miniaturas
  PHOTO_LIST.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Foto del álbum";
    img.addEventListener("click", () => showModal(src));
    albumView.appendChild(img);
  });
}

// Mostrar imagen ampliada
function showModal(src) {
  modalView.innerHTML = `<img src="${src}" alt="Foto ampliada">`;
  modalView.style.display = "flex";
  modalView.style.top = window.pageYOffset + "px";
  document.body.classList.add("no-scroll");
}

// Cerrar modal al hacer clic
modalView.addEventListener("click", () => {
  modalView.style.display = "none";
  document.body.classList.remove("no-scroll");
  modalView.innerHTML = "";
});
