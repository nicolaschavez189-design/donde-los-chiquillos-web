# Cómo actualizar los precios de la web (sin saber programar)

Los precios de la carnicería viven en **un solo archivo**: `productos.js`.
Todo lo demás (diseño, fotos, WhatsApp) queda igual.

Hay dos formas de cambiarlos. La **Opción A** es la más fácil.

---

## Opción A: usar el "Panel de precios" de la misma página (recomendada)

1. Entra a la web: https://donde-los-chiquillos-2-0.nicolaschavez189.workers.dev/
2. Baja hasta el pie de página y toca **Panel de precios** (abajo a la derecha).
3. Cambia los precios de hoy. Escribe solo números, **sin puntos y sin $**.
   - Ejemplo: para $15.990 escribe `15990`.
4. Si algo se agotó, desmarca **Disponible**. En la web aparecerá como "Agotado hoy" y no se podrá pedir.
5. Si cambia el pedido mínimo para despacho, cámbialo en su casilla.
6. Toca **Ver cambios en la página** para revisar cómo queda tu catálogo.
7. Toca **Descargar productos.js**. Se guardará un archivo con ese nombre en tu computador o celular.
8. Sube ese archivo a GitHub reemplazando el que ya está:
   - Entra a https://github.com/nicolaschavez189-design/donde-los-chiquillos-web
   - Abre el archivo `productos.js`.
   - Toca el lápiz (Edit).
   - Borra todo lo que aparece y pega todo el contenido del archivo que descargaste (puedes abrirlo con el Bloc de notas).
   - Toca **Commit changes** y confirma.
9. Vuelve a la web y recarga la página (en computador `Ctrl + F5`; en celular cierra y vuelve a abrir la pestaña). La web lee los precios directo del archivo de GitHub, así que no tienes que tocar Cloudflare ni pedir que la vuelvan a publicar: el precio nuevo aparece en menos de un minuto.
   Si algo no cambia, revisa en GitHub que el archivo `productos.js` muestre tu precio nuevo en la rama `main`.

> Importante: el panel no cambia la página pública por sí solo. Los cambios quedan
> en tu navegador hasta que subas el `productos.js` nuevo a GitHub.

---

## Opción B: editar el archivo directamente en GitHub

1. Entra al repositorio: https://github.com/nicolaschavez189-design/donde-los-chiquillos-web
2. Abre `productos.js` y toca el lápiz.
3. Busca el producto y cambia solo el número de `"precio"`:

```js
{
  "id": "lomo-liso",
  "nombre": "Lomo liso",
  "categoria": "Vacuno",
  "precio": 15990,      <-- cambia solo este número (sin puntos ni $)
  "imagen": "assets/img/lomo-liso.jpg",
  "disponible": true    <-- true = se puede pedir / false = "Agotado hoy"
}
```

4. Para actualizar la fecha que se muestra en el catálogo, cambia también:

```js
"actualizado": "28-12-2026"
```

5. Toca **Commit changes** y confirma. Vuelve a la web y recarga (`Ctrl + F5`, o cierra y abre la pestaña en el celular): el precio nuevo aparece en menos de un minuto.

> Reglas de oro: no borres comas, llaves ni comillas. Si te equivocas, en GitHub
> puedes ver el historial del archivo y volver a una versión anterior.

---

## Para cambiar otros datos del negocio

En la parte de arriba de `productos.js`, dentro de `"negocio"`:

| Dato | Dónde | Ejemplo |
|---|---|---|
| Número de WhatsApp | `"whatsapp"` | `"56982754409"` (sin + ni espacios) |
| Pedido mínimo para despacho | `"minimoDespacho"` | `70000` |
| Fecha de actualización de precios | `"actualizado"` | `"28-12-2026"` |

La dirección, el horario y los textos de las secciones están en `index.html`.
Si necesitas cambiar algo ahí y no te sientes seguro, pídelo y lo hacemos juntos.

---

## Si un día la web no muestra los cambios

1. Revisa que el archivo se llame exactamente `productos.js` (minúsculas).
2. Revisa que no falten comas ni llaves (el panel descargado ya viene correcto).
3. Fuerza la recarga del navegador: `Ctrl + F5` en computador, o cierra y vuelve a abrir la pestaña en el celular.
4. Revisa que el archivo `productos.js` en GitHub tenga tu cambio (rama `main`) y que la página que estás mirando sea la dirección oficial: https://donde-los-chiquillos-2-0.nicolaschavez189.workers.dev/
5. Si en GitHub el archivo quedó bien pero la web sigue igual después de 3 minutos, avísame con el nombre del producto y el precio nuevo para revisarlo.
