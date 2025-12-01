//Ejercicio 2: - Preparar un desayuno
//Objetivo: Simular la preparación de un desayuno utilizando callbacks.
//Instrucciones:
//1. Crea una función llamada prepararDesayuno que simule hacer panqueques y luego llame a
//un callback para servirlos.
//2. La función debe:
// Imprimir " Preparando panqueques..." en la consola.
// Usar setTimeout para simular que la preparación tarda 3 segundos.
// Después de 3 segundos, llamar al callback con el mensaje "Panqueques listos para
//servir."
//3. Crea una función llamada servirDesayuno que reciba un mensaje y lo imprima en la
//consola.
//Código base:
//function prepararDesayuno(callback) {
//console.log(" Preparando panqueques...");
// Simular que tarda 3 segundos en preparar los panqueques
//}
//function servirDesayuno(mensaje) {
//console.log(mensaje);
//}
// Llamada a la función (debes completarla)
//prepararDesayuno(servirDesayuno);
//Desafío Extra
//Modifica el código para que después de servir los panqueques, se sirva un jugo de naranja con
//otro callback.

function prepararDesayuno(callback) {
    console.log("Preparando panqueques...");
    setTimeout(() => {
        callback("Panqueques listos para servir");
    }, 3000);
}

function servirDesayuno(mensaje) {
    console.log(mensaje);
    console.log("Serviendo panqueques");
}

prepararDesayuno(servirDesayuno);