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
   actualizado: "29-12-2026"
  },
  productos: [
    // ===== POLLO =====
    {
      id: "pechuga-deshuesada",
      nombre: "Pechuga deshuesada",
      categoria: "Pollo",
      precio: 6000,
      imagen: "assets/img/pechuga-deshuesada.jpg",
      disponible: true
    },
    {
      id: "pechuga-con-hueso",
      nombre: "Pechuga con hueso",
      categoria: "Pollo",
      precio: 5190,
      imagen: "assets/img/pechuga-con-hueso.jpg",
      disponible: true
    },
    {
      id: "patas-de-pollo",
      nombre: "Patas de pollo",
      categoria: "Pollo",
      precio: 2290,
      imagen: "assets/img/patas-de-pollo.jpg",
      disponible: true
    },
    {
      id: "truto-entero",
      nombre: "Truto entero",
      categoria: "Pollo",
      precio: 4000,
      imagen: "assets/img/truto-entero.jpg",
      disponible: true
    },
    {
      id: "truto-largo",
      nombre: "Truto largo",
      categoria: "Pollo",
      precio: 3000,
      imagen: "assets/img/truto-largo.jpg",
      disponible: true
    },
    {
      id: "truto-ala",
      nombre: "Truto ala",
      categoria: "Pollo",
      precio: 3700,
      imagen: "assets/img/truto-ala.jpg",
      disponible: true
    },
    {
      id: "ala",
      nombre: "Ala",
      categoria: "Pollo",
      precio: 3600,
      imagen: "assets/img/ala.jpg",
      disponible: true
    },
    {
      id: "pollo-entero",
      nombre: "Pollo entero",
      categoria: "Pollo",
      precio: 3590,
      imagen: "assets/img/pollo-entero.jpg",
      disponible: true
    },
    {
      id: "contre",
      nombre: "Contre",
      categoria: "Pollo",
      precio: 3990,
      imagen: "assets/img/contre.jpg",
      disponible: true
    },
    {
      id: "panita",
      nombre: "Panita de pollo",
      categoria: "Pollo",
      precio: 2600,
      imagen: "assets/img/panita.jpg",
      disponible: true
    },

    // ===== VACUNO =====
    {
      id: "lomo-liso",
      nombre: "Lomo liso",
      categoria: "Vacuno",
      precio: 15990,
      imagen: "assets/img/lomo-liso.jpg",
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
      id: "posta-rosada",
      nombre: "Posta rosada",
      categoria: "Vacuno",
      precio: 12000,
      imagen: "assets/img/posta-rosada.jpg",
      disponible: true
    },
    {
      id: "asado-carnicero",
      nombre: "Carnicero",
      categoria: "Vacuno",
      precio: 10990,
      imagen: "assets/img/asado-carnicero.jpg",
      disponible: true
    },
    {
      id: "molida-especial",
      nombre: "Molida especial",
      categoria: "Vacuno",
      precio: 10990,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "churrasco",
      nombre: "Churrasco",
      categoria: "Vacuno",
      precio: 12000,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "costilla-coluda",
      nombre: "Costilla coluda",
      categoria: "Vacuno",
      precio: 7990,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "longaniza",
      nombre: "Longaniza",
      categoria: "Vacuno",
      precio: 6490,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "guatita",
      nombre: "Guatita",
      categoria: "Vacuno",
      precio: 5980,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "patas-de-vaca",
      nombre: "Patas de vaca",
      categoria: "Vacuno",
      precio: 4890,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "chunchule",
      nombre: "Chunchule",
      categoria: "Vacuno",
      precio: 4890,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "panita-vacuno",
      nombre: "Panita de vacuno",
      categoria: "Vacuno",
      precio: 4980,
      imagen: "assets/img/foto-pendiente.svg",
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

    // ===== CHANCHO (CERDO) =====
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
      id: "chuleta-parrillera",
      nombre: "Chuleta parrillera",
      categoria: "Cerdo",
      precio: 5190,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "chuleta-centro",
      nombre: "Chuleta centro",
      categoria: "Cerdo",
      precio: 4990,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "bistec-de-cerdo",
      nombre: "Bistec de cerdo",
      categoria: "Cerdo",
      precio: 3990,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "cazuela-cerdo",
      nombre: "Cazuela cerdo",
      categoria: "Cerdo",
      precio: 3990,
      imagen: "assets/img/foto-pendiente.svg",
      disponible: true
    },
    {
      id: "patas-de-chancho",
      nombre: "Patas de chancho",
      categoria: "Cerdo",
      precio: 3290,
      imagen: "assets/img/patas-de-chancho.jpg",
      disponible: true
    }
  ]
};
