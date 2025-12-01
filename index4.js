//Ejercicio4 de Callback => "Base de Datos"
//Simulada
//Objetivo: Entender el uso de callbacks para manejar
//operaciones asíncronas, simulando consultas a una base de
//datos.
//Descripción del Ejercicio
//Vamos a simular dos tablas:
// ventas: Contiene registros de ventas con idarticulo,
//cantidad y fecha.
// articulos: Contiene idarticulo y nombre.
//Tu tarea es escribir una función que:
//1. Encuentre los idarticulos con más de 3 ventas.
//2. Busque los nombres de esos idarticulos en la tabla
//articulos.
//3. Utilice callbacks para manejar las operaciones asíncronas.
//4. Al final la respuesta en un listado con los nombres, id y cantidad de ventas de los ventas cuya
//cantidad sea superior a 3
//Televisor (id=xxxxx) tuvo 3 ventas
//Nevera (id=yyyyy) tuvo 7 ventas

const ventas = [
    { id: 1, idarticulo: 101, cantidad: 2, fecha: '2024-08-01' },
    { id: 2, idarticulo: 102, cantidad: 1, fecha: '2024-08-01' },
    { id: 3, idarticulo: 103, cantidad: 3, fecha: '2024-08-02' },
    { id: 4, idarticulo: 101, cantidad: 4, fecha: '2024-08-02' },
    { id: 5, idarticulo: 101, cantidad: 1, fecha: '2024-08-03' },
    { id: 6, idarticulo: 104, cantidad: 1, fecha: '2024-08-03' },
    { id: 7, idarticulo: 102, cantidad: 7, fecha: '2024-08-04' },
    { id: 8, idarticulo: 101, cantidad: 1, fecha: '2024-08-04' },
    { id: 9, idarticulo: 102, cantidad: 1, fecha: '2024-08-05' },
    { id: 10, idarticulo: 103, cantidad: 2, fecha: '2024-08-05' }
]

const articulos = [
    { idarticulo: 101, nombre: 'Articulo A' },
    { idarticulo: 102, nombre: 'Articulo B' },
    { idarticulo: 103, nombre: 'Articulo C' },
    { idarticulo: 104, nombre: 'Articulo D' }
]

const getVentasAgrupadas = (callback) =>{
    setTimeout(() => {
        const agrupado = {};

        ventas.forEach(v => {
            if (!agrupado[v.idarticulo]) {
                agrupado[v.idarticulo] = 0;
            }
            agrupado[v.idarticulo] += v.cantidad;
        })

        callback(agrupado);
    }, 600)
}

const getNombreArticulo = (idarticulo, callback) => {
    setTimeout(() => {
        const art = articulos.find(a => a.idarticulo === idarticulo);
        callback(art.nombre);
    }, 500)
}

getVentasAgrupadas((resumenVentas) => {
  const ids = Object.keys(resumenVentas).filter(id => resumenVentas[id] > 3);

  ids.forEach(id => {
    const ventasTotales = resumenVentas[id];
    getNombreArticulo(parseInt(id), (nombre) => {
      if (nombre) {
        console.log(`${nombre} (id=${id}) tuvo ${ventasTotales} ventas`);
      }
    });
  });
});