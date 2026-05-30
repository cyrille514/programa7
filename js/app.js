// 1. Captura de elementos de la interfaz (DOM)
const formulario = document.getElementById("form-palindromo");
const inputTexto = document.getElementById("input-texto");
const contenedorResultado = document.getElementById("contenedor-resultado");
const textoResultado = document.getElementById("texto-resultado");

// 2. Función flecha pura encargada de evaluar la lógica de palíndromo
const verificarPalindromo = (texto) => {
    if (!texto.trim()) return false;

    // Quita mayúsculas, acentos, diéresis y espacios intermedios
    const textoLimpio = texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "");

    // Invierte el texto limpio para compararlo
    const textoInvertido = textoLimpio.split("").reverse().join("");
    return textoLimpio === textoInvertido;
};

// 3. Escuchador de eventos (Event Listener) asignado al formulario
formulario.addEventListener("submit", (evento) => {
    // Frena el comportamiento nativo de refrescar la página
    evento.preventDefault(); 

    // Capturar el valor original introducido por el usuario
    const cadenaOriginal = inputTexto.value;

    // Ejecutar la función flecha de procesamiento
    const esValido = verificarPalindromo(cadenaOriginal);

    // Reiniciar las clases base del contenedor de resultados para no acumular colores anteriores
    contenedorResultado.className = "mt-6 p-4 rounded-xl hidden transition-all duration-300 ease-out opacity-0 transform translate-y-2";

    // Modificar el estilo dinámicamente según el resultado booleano usando Tailwind
    if (esValido) {
        contenedorResultado.classList.add("bg-emerald-50", "border", "border-dashed", "border-emerald-300", "text-emerald-800");
        textoResultado.textContent = `¡Sí! "${cadenaOriginal}" es un palíndromo.`;
    } else {
        contenedorResultado.classList.add("bg-rose-50", "border", "border-dashed", "border-rose-300", "text-rose-800");
        textoResultado.textContent = `No, "${cadenaOriginal}" no es un palíndromo.`;
    }

    // Hacer visible el contenedor aplicando la animación fluida de Tailwind
    contenedorResultado.classList.remove("hidden");
    
    // Retardo asíncrono mínimo para activar la transición visual de opacidad
    setTimeout(() => {
        contenedorResultado.classList.remove("opacity-0", "translate-y-2");
        contenedorResultado.classList.add("opacity-100", "translate-y-0");
    }, 10);
});

