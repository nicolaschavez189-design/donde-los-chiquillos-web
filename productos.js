/* ============================================================
   DONDE LOS CHIQUILLOS 2.0 - PRECIOS Y PRODUCTOS
   ============================================================
   ESTE ES EL UNICO ARCHIVO QUE TIENES QUE EDITAR CUANDO
   CAMBIAN LOS PRECIOS O SE AGOTA UN PRODUCTO.

   COMO SE EDITA (sin saber programar):
   - "precio": escribe el precio en pesos, SIN puntos y SIN $.
     Ejemplo: para $15.990 escribe 15990
   - "disponible": true = se muestra y se puede pedir.
     false = aparece como "Agotado hoy" y no se puede pedir.
   - No borres las comas ni las llaves. Si dudas, usa el
     "Panel de precios" que hay al pie de la pagina: te
     descarga este mismo archivo ya actualizado.

   TAMBIEN PUEDES HACERLO DESDE LA PAGINA:
   Baja hasta el pie, toca "Panel de precios", cambia los valores
   y pulsa "Descargar productos.js". Luego reemplaza este archivo
   en GitHub por el nuevo (mismo nombre: productos.js).
   ============================================================ */

window.CHIGUILLOS = {
  negocio: {
    whatsapp: "56982754409",
    minimoDespacho: 70000,
    actualizado: "28-12-2026"
  },
  productos: [
    {
      id: "lomo-liso",
      nombre: "Lomo liso",
      categoria: "Vacuno",
      precio: 15990,
      imagen: "assets/img/lomo-liso.jpg",
      disponible: true
    },
    {
      id: "asado-carnicero",
      nombre: "Asado carnicero",
      categoria: "Vacuno",
      precio: 10990,
      imagen: "assets/img/asado-carnicero.jpg",
      disponible: true
    },
    {
      id: "posta-rosada",
      nombre: "Posta rosada",
      categoria: "Vacuno",
      precio: 12000,
      imagen: "assets/img/posta-rosada.jpg",
      disponible: true
    },
    {
      id: "asiento",
      nombre: "Asiento",
      categoria: "Vacuno",
      precio: 14990,
      imagen: "assets/img/asiento.jpg",
      disponible: true
    },
    {
      id: "cazuela",
      nombre: "Cazuela",
      categoria: "Vacuno",
      precio: 3490,
      imagen: "assets/img/cazuela.jpg",
      disponible: true
    },
    {
      id: "costillar-con-panceta",
      nombre: "Costillar con panceta",
      categoria: "Cerdo",
      precio: 6990,
      imagen: "assets/img/costillar-con-panceta.jpg",
      disponible: true
    },
    {
      id: "pulpa-de-cerdo",
      nombre: "Pulpa de cerdo",
      categoria: "Cerdo",
      precio: 4990,
      imagen: "assets/img/pulpa-de-cerdo.jpg",
      disponible: true
    },
    {
      id: "patas-de-chancho",
      nombre: "Patas de chancho",
      categoria: "Cerdo",
      precio: 3290,
      imagen: "assets/img/patas-de-chancho.jpg",
      disponible: true
    },
    {
      id: "panita",
      nombre: "Panita",
      categoria: "Cerdo",
      precio: 2600,
      imagen: "assets/img/panita.jpg",
      disponible: true
    }
  ]
};
