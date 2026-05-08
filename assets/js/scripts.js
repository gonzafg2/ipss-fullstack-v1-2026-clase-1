boton.addEventListener("click", function() {
    alert("¡Hola! Has presionado el botón.");
});

try {
    // Código que podría lanzar un error o podría fallar
    const boton = document.getElementById("boton");
    
} catch (error) {
    console.error("Error al intentar acceder al botón:", error);
}
// Cura del Cáncer Prostático