//Ejercicio5: Simulación de un Pedido de Alimentos
//Imaginee que eres responsable de gestionar pedidos para un restaurante. Cada pedido
//consiste en una serie de ingredientes que deben ser preparados por diferentes cocineros.
//Cada cocinero se tarda un tiempo aleatorio para preparar su parte del pedido.
//El ejercicio consiste en:
//1. Simular ingredientes: Cada ingrediente tiene un nombre y un tiempo estimado para ser
//preparado (en milisegundos).
//2. Simular cocineros: Cada cocinero es responsable de un grupo de ingredientes. Cada
//cocinero tarda un tiempo aleatorio en procesar su grupo.
//3. Gestión de Promesas: Utilizando promesas, cada cocinero devuelve un mensaje indicando
//que terminó de procesar su grupo de ingredientes.
//4. Composición de las promesas: Una vez que todos los cocineros han terminado, se debe
//devolver un mensaje global indicando que el pedido está listo.
//Requisitos:
// Ingredientes: Un array de objetos que contiene el nombre y el tiempo de preparación de
//cada ingrediente.
// Cocineros: Un array de objetos donde cada cocinero es responsable de un grupo de
//ingredientes.
// Uso de Promesas: Cada cocinero debe devolver una promesa que se resuelve cuando
//termina de preparar su grupo de ingredientes.
//Instrucciones:
//1. Ingredientes:
//o Crear un array de objetos que represente los ingredientes del pedido, donde cada
//objeto tiene una propiedad nombre (string) y tiempo (número de milisegundos).

//2. Cocineros:
//o Crear un array de objetos de cocineros. Cada cocinero debe ser responsable de
//preparar un conjunto de ingredientes.
//o Simular el proceso de preparación utilizando una promesa que se resuelve después
//del tiempo indicado en cada ingrediente.

//3. Simulación de trabajo:
//o Cada cocinero debe "preparar" sus ingredientes en un tiempo aleatorio entre 1 y 3
//segundos. La promesa del cocinero debe resolverse una vez que termine de
//preparar todos los ingredientes de su grupo.

//4. Composición de Promesas:
//o Debes esperar a que todos los cocineros hayan terminado de preparar sus
//ingredientes antes de devolver el mensaje "Pedido listo".

const ingredientes = [
  { nombre: "Pollo", tiempo: 1500 },
  { nombre: "Arroz", tiempo: 1000 },
  { nombre: "Verduras", tiempo: 1200 },
  { nombre: "Salsa", tiempo: 800 },
  { nombre: "Especias", tiempo: 500 }
];

const cocineros = [
  { nombre: "Carlos", ingredientes: ["Pollo", "Especias"] },
  { nombre: "Ana", ingredientes: ["Arroz"] },
  { nombre: "Luis", ingredientes: ["Verduras", "Salsa"] }
];

function prepararIngrediente(ingrediente) {
  return new Promise(resolve => {
    setTimeout(() => resolve(`Ingrediente ${ingrediente.nombre} listo`), ingrediente.tiempo);
  });
}

function trabajarCocinero(cocinero) {
  return new Promise(async resolve => {
    const tiempoExtra = Math.floor(Math.random() * 2000) + 1000;

    const lista = cocinero.ingredientes.map(nombreIng =>
      ingredientes.find(i => i.nombre === nombreIng)
    );

    for (const ing of lista) {
      await prepararIngrediente(ing);
    }

    setTimeout(() => {
      resolve(`Cocinero ${cocinero.nombre} terminó sus ingredientes`);
    }, tiempoExtra);
  });
}

Promise.all(cocineros.map(c => trabajarCocinero(c)))
  .then(resultados => {
    resultados.forEach(r => console.log(r));
    console.log("Pedido listo");
});