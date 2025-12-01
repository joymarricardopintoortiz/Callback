//Ejercicio 3: - Descargar un archivo y procesarlo
//Objetivo: Simular la descarga de un archivo y luego procesarlo usando callbacks anidados.

//Instrucciones:

//4. Crea una función llamada descargarArchivo que reciba un nombre de archivo y un
//callback.
// Debe imprimir "Descargando [archivo]...".
// Usar setTimeout para simular que la descarga tarda 4 segundos.
// Después de 4 segundos, debe llamar al callback con el mensaje "Archivo [archivo]
//descargado."
//5. Crea otra función llamada procesarArchivo que reciba el mensaje y otro callback.
// Debe imprimir "Procesando archivo...".
// Usar setTimeout para simular que el procesamiento tarda 2 segundos.
// Luego debe llamar al callback con el mensaje "Archivo procesado exitosamente."
//6. Finalmente, crea una función llamada finalizarProceso que reciba el mensaje final y lo
//imprima en consola.
//Código base:
//function descargarArchivo(nombreArchivo, callback) {
//console.log(`Descargando ${nombreArchivo}...`);
// Simular 4 segundos de espera antes de llamar al callback
//}
//function procesarArchivo(mensaje, callback) {
//console.log("Procesando archivo...");
// Simular 2 segundos de procesamiento antes de llamar al
//callback
//}
//function finalizarProceso(mensaje) {
//console.log(mensaje);
//}
// Llamada a las funciones (debes completarlas)
//descargarArchivo("documento.pdf", function(mensajeDescarga) {
//console.log(mensajeDescarga);
//procesarArchivo(mensajeDescarga, function(mensajeProcesado) {
//console.log(mensajeProcesado);
//finalizarProceso("Todo el proceso ha finalizado con
//éxito.");
//});
//});
//Desafío Extra
//Modifica el código para que:

//Después del procesamiento del archivo, se envíe automáticamente un correo de confirmación con
//otro callback.
//Se muestre un mensaje de error si la descarga falla

function descargarArchivo(nombreArchivo, callback) {
    console.log(`Descargando ${nombreArchivo}...`);
    setTimeout(() => {
        callback("Archivo " + "documento.pdf" + " descargado");
        console.log("Descarga finalizada");
    }, 4000);
}

function procesarArchivo(mensaje, callback) {
    console.log(mensaje);
    console.log("Procesando archivo...");
    setTimeout(() => {
        callback("Archivo procesado exitosamente");
    }, 2000);
}

function finalizarProceso(mensaje) {
    console.log(mensaje);
}

descargarArchivo("documento.pdf", function (mensajeDescarga) {
    console.log(mensajeDescarga);
    procesarArchivo(mensajeDescarga, function (mensajeProcesado) {
        console.log(mensajeProcesado);
        finalizarProceso("Todo el proceso ha finalizado con exito");
    });
});