# Control de Pesajes · Compostera PER

App web (PWA) para registrar los pesajes diarios de residuos recuperados, funciona sin internet y genera recibos en PDF.

## Qué incluye

- `index.html` — la app completa (interfaz, lógica y almacenamiento local). Es el único archivo que en realidad "hace" la app.
- `manifest.json` y `service-worker.js` — permiten instalarla en el celular como si fuera una app nativa y que funcione sin conexión.
- `icon-192.png`, `icon-512.png` — íconos de la app.
- `apps-script.gs` — código para pegar en Google Apps Script y recibir automáticamente los datos en una Google Sheet.

## Cómo funciona (resumen)

- Todos los pesajes se guardan en el propio celular (IndexedDB del navegador), así que **no necesita internet para operar día a día**.
- Puedes registrar varias pesadas del mismo material en el mismo día; la app las va sumando en un solo total neto.
- Cada pesada puede llevar un descuento de 10%, 20%, 30% o un porcentaje personalizado (por ejemplo, plástico sucio). El sistema resta el descuento antes de sumarlo al total del material.
- El botón **Recibo PDF** genera el recibo del día seleccionado (por fecha), con el detalle por material y el total, listo para guardar o compartir.
- El botón **Exportar Excel** descarga un `.xlsx` con el detalle de todas las pesadas y un resumen por fecha — puedes subir ese archivo a Drive manualmente.
- El botón **Enviar a Sheets** manda los totales del día directamente a una Google Sheet (requiere internet en ese momento y haber configurado la URL, ver más abajo).

---

## Paso 1 — Probarla ya mismo (sin instalar nada)

Antes de publicarla, puedes abrir `index.html` directo en el navegador de tu computador o celular para probarla. Algunas funciones (como el service worker offline) solo se activan cuando la app está servida desde un dominio real, pero el registro de pesajes, PDF y Excel funcionan igual.

## Paso 2 — Publicarla gratis (para poder instalarla en Android)

### Opción A — GitHub Pages (paso a paso, para que no falte nada)

1. Ve a tu repositorio en GitHub (ej. `Pesajes-PER`).
2. **Importante**: el repositorio debe ser **público** para que Pages sea gratis. Si tiene un candado 🔒 junto al nombre, es privado:
   - Ve a **Settings > General**, baja hasta el final ("Danger Zone")
   - **Change repository visibility > Change to public** > escribe el nombre del repo para confirmar
3. Ve a la pestaña **Code** de tu repositorio y sube los **7 archivos de este ZIP** directo a la raíz (no dentro de ninguna carpeta): `index.html`, `manifest.json`, `service-worker.js`, `icon-192.png`, `icon-512.png`, `apps-script.gs`, `README.md`.
   - Botón "Add file" > "Upload files" > arrastra los 7 archivos > "Commit changes"
4. Ve a **Settings > Pages** (menú izquierdo).
5. En "Build and deployment" > "Source" elige **"Deploy from a branch"**.
6. En "Branch" elige **`main`** y la carpeta **`/ (root)`** > **Save**.
7. Espera 1-2 minutos y recarga la página — arriba te mostrará la URL, algo como `https://tu-usuario.github.io/Pesajes-PER/`.
8. Entra a esa URL desde Chrome en tu Android para instalarla.

Si después de hacer esto la opción de Pages sigue sin aparecer, revisa que el repositorio realmente haya quedado público (recarga la página del repo y confirma que ya no tenga el candado).

### Opción B — Netlify Drop (más simple, sin repositorio)

Entras a [app.netlify.com/drop](https://app.netlify.com/drop) y arrastras la carpeta con los 7 archivos (o el ZIP completo); te da una URL al instante, sin necesidad de cuenta ni repositorio.

## Paso 3 — Instalarla en tu Android

1. Abre la URL de tu app en **Chrome** desde el celular.
2. Chrome mostrará la opción "Agregar a pantalla de inicio" o "Instalar app" (o desde el menú ⋮ > "Instalar aplicación").
3. Quedará como un ícono más en tu celular, se abre en pantalla completa y funciona sin internet.

## Paso 4 — Activar el envío automático a Google Sheets (opcional, cuando quieras)

1. Crea una Google Sheet nueva.
2. Extensiones > Apps Script, borra el contenido y pega el de `apps-script.gs`.
3. Implementar > Nueva implementación > tipo "Aplicación web", ejecutar como "Yo", acceso "Cualquier usuario".
4. Copia la URL que te da Google.
5. En la app: ⚙️ Ajustes > pestaña Sincronización > pega la URL > Guardar.
6. Desde ese momento, el botón "Enviar a Sheets" agregará una fila por material a la hoja "Pesajes" cada vez que lo uses con internet.

Si prefieres no configurar esto todavía, siempre puedes usar "Exportar Excel" y subir el archivo tú mismo a Drive.

## Recuperadores y supervisor

En ⚙️ Ajustes → Recuperadores puedes crear una sola vez la base de datos con nombre y cédula de cada recuperador. Luego, en la pantalla principal, cada día solo marcas con un check quiénes trabajaron ese día (pueden ser 2, 3 o más). El supervisor y su cédula se registran directamente en la pantalla principal.

## Marca del recibo

En ⚙️ Ajustes → Marca puedes subir el logo oficial de la empresa (PNG o JPG) y elegir el color principal del recibo. Ambos quedan guardados en el celular y se usan automáticamente en cada PDF.

## Editar o borrar una pesada individual

En la tabla "Acumulado del día por material", toca "detalle" junto al material — ahí ves cada pesada por separado y puedes editarla (corregir el peso o el % de descuento) o borrarla sin afectar las demás.

## Notas y siguientes pasos posibles

- Los datos quedan guardados en el navegador de ese celular específico; si cambias de celular o borras datos del navegador, se pierde el historial local (por eso conviene exportar o sincronizar seguido).
- Se puede agregar una edición más fina de pesadas individuales (no solo por material), notificaciones, o un login multiusuario si más adelante se necesita que varios operadores usen la misma app con roles distintos — dímelo cuando quieras y lo construimos.
