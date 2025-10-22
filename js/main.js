/**
 * Función que simula el comportamiento de un href
 * @param {string} url - La URL a la que se debe navegar.
 * @param {boolean} [showAlert=false] - Opcional: Si se debe mostrar una alerta antes de navegar.
 */
function navegarA(url, showAlert = false) {
    if (showAlert) {
        alert('Redireccionando a: ' + url);
    }
    
    // La clave para la navegación es cambiar la propiedad window.location.href
    window.location.href = url;
}

/**
 * Genera una ventana de impresión que simula un PDF vacío.
 * Este método abre una nueva ventana, añade contenido (opcional) 
 * y llama al diálogo de impresión del navegador.
 */
function imprimirPDFVacio() {
    
    // 1. Abre una nueva ventana/pestaña
    const printWindow = window.open('', '_blank');

    // Verifica si la ventana se abrió correctamente
    if (!printWindow) {
        alert("El navegador bloqueó la ventana emergente. Por favor, permítalas para generar el PDF.");
        return;
    }

    // 2. Define el contenido básico del "PDF"
    const content = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Reporte HydroFlow Vacio</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                h1 { color: #004c8c; border-bottom: 2px solid #ccc; padding-bottom: 10px; }
                /* Oculta los elementos que no quieres imprimir (como el pie de página del navegador) */
                @media print {
                    @page { margin: 1in; }
                }
            </style>
        </head>
        <body>
            <h1>Reporte de HydroFlow</h1>
            <p><strong>Generado el:</strong> ${new Date().toLocaleDateString('es-ES')}</p>
            <p>Este documento simula la generación de un reporte en formato PDF.</p>
            
            <div style="height: 400px; border: 1px solid #ddd; padding: 15px; margin-top: 30px;">
                Espacio reservado para el contenido del informe. (Actualmente vacío)
            </div>
        </body>
        </html>
    `;

    // 3. Escribe el contenido en la nueva ventana
    printWindow.document.write(content);
    printWindow.document.close(); // Cierra el stream de escritura

    // 4. Llama al comando de impresión
    // Se añade un pequeño retardo para asegurar que el contenido se cargue completamente antes de imprimir
    setTimeout(() => {
        printWindow.print();
        // Opcional: cierra la ventana después de que el usuario interactúa (si el navegador lo permite)
        // printWindow.close(); 
    }, 500); 
}