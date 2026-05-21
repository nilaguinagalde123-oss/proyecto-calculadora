// Le dice al navegador que espere a que cargue todo el HTML antes de ejecutar el código
document.addEventListener('DOMContentLoaded', () => {
    
    // CAPTURA DE ELEMENTOS: Buscamos las casillas y botones del HTML usando sus "id"
    const btnCalcular = document.getElementById('btn-calcular'); // El botón de calcular
    const btnLimpiar = document.getElementById('btn-limpiar'); // NUEVO: El botón de limpiar
    const inputHoras = document.getElementById('horas'); // La casilla de horas
    const inputPrecio = document.getElementById('precio-hora'); // La casilla de precio
    const resultadoBox = document.getElementById('resultado-box'); // La caja que contiene el resultado
    const totalText = document.getElementById('total-text'); // El texto exacto del precio

    // OYENTE DE EVENTOS PARA CALCULAR: Escucha el clic en el botón de calcular
    btnCalcular.addEventListener('click', () => {
        // Conversión de datos a números reales con decimales
        const horas = parseFloat(inputHoras.value);
        const precio = parseFloat(inputPrecio.value);

        // Validación de seguridad para números inválidos o menores a cero
        if (isNaN(horas) || isNaN(precio) || horas <= 0 || precio <= 0) {
            alert('Por favor, ingresa números válidos mayores a cero.'); 
            return; 
        }

        // Operación lógica matemática
        const total = horas * precio;

        // Actualización de pantalla y visibilidad del resultado
        totalText.innerText = `$${total.toFixed(2)} USD`;
        resultadoBox.style.display = 'block'; 
    });

    // NUEVO: OYENTE DE EVENTOS PARA LIMPIAR: Escucha el clic en el botón de limpiar
    btnLimpiar.addEventListener('click', () => {
        // Vaciamos las casillas de texto asignándoles un valor vacío ""
        inputHoras.value = "";
        inputPrecio.value = "";
        
        // Volvemos a ocultar la caja verde de resultados cambiándola a 'none'
        resultadoBox.style.display = 'none';
        
        // Reiniciamos el texto del dinero a su estado original
        totalText.innerText = "$0.00 USD";
    });
});

