//Ejercicio 1 - Saludar a un amigo después de un tiempo

//Objetivo: Crear una función que use un callback para saludar a un amigo después de esperar un
//tiempo determinado.

//Instrucciones:
//1. Escribe una función llamada saludarDespuesDe que tome dos parámetros:
// nombre: el nombre de la persona a saludar.
// callback: una función que se ejecutará después de 2 segundos.
//2. Dentro de saludarDespuesDe, usa setTimeout para esperar 2 segundos antes de ejecutar
//el callback.
//3. La función callback debe imprimir en la consola: " ¡Hola, [nombre]! ¿Cómo estás?".
//Código base:
//function saludarDespuesDe(nombre, callback) {
// Tu código aquí
//}
//function mostrarSaludo(nombre) {
//console.log(`¡Hola, ${nombre}! ¿Cómo estás?`);
//}
// Llamada a la función (debes completarla)
//saludarDespuesDe("Ana", mostrarSaludo);
//Desafío Extra

//Modifica el código para que el tiempo de espera sea configurable, es decir, el usuario pueda
//decidir cuántos segundos esperar antes de saludar.

function saludarDespuesDe(nombre, tiempo, callback) {
    setTimeout(() => {
        callback(nombre);
    }, tiempo * 2000);
}

function mostrarSaludo(nombre) {
    console.log(`¡Hola, ${nombre}! ¿Cómo estás?`);
}

saludarDespuesDe("Ana", 2, mostrarSaludo);