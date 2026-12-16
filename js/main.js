
// ========================================
// SELECTOR DE IDIOMA
// ========================================

// Idioma inicial de la página
let currentLanguage = "ca";

// Botón para cambiar de idioma
const languageButton = document.getElementById("language-toggle");

// Función que cambia el idioma
function changeLanguage() {

    // Alternamos entre catalán y castellano
    currentLanguage = currentLanguage === "ca" ? "es" : "ca";

    // Buscamos todos los elementos que tienen traducciones
    const elements = document.querySelectorAll("[data-ca][data-es]");

    // Actualizamos sus textos
    elements.forEach(element => {

        element.textContent = element.dataset[currentLanguage];

    });

    // Actualizamos el idioma declarado en el documento HTML
    document.documentElement.lang = currentLanguage;

    // El botón muestra ambos idiomas y resalta el activo
    languageButton.innerHTML = currentLanguage === "ca"
    ? "<strong>CAT</strong> | ES"
    : "CAT | <strong>ES</strong>";

    // Actualizamos el título de la pestaña
    document.title = currentLanguage === "ca"
        ? "Sindicat d'Habitatge de Palma"
        : "Sindicato de Vivienda de Palma";
}


// ========================================
// EVENTO DEL BOTÓN
// ========================================

languageButton.addEventListener("click", changeLanguage);
