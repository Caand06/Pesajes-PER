/**
 * SINCRONIZACIÓN "Control de Pesajes" -> Google Sheets
 * ------------------------------------------------------
 * 1. Crea una Google Sheet nueva (o usa una existente).
 * 2. En la Sheet, ve a Extensiones > Apps Script.
 * 3. Borra el contenido de Code.gs y pega TODO este archivo.
 * 4. Guarda el proyecto (nómbralo, por ejemplo, "Sync Pesajes PER").
 * 5. Haz clic en "Implementar" > "Nueva implementación".
 *    - Tipo: "Aplicación web"
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier usuario"
 * 6. Copia la URL que te entrega ("URL de la aplicación web").
 * 7. Pégala en la app, en Ajustes > Sincronización > URL del Web App.
 *
 * Cada vez que el operador presione "Enviar a Sheets" con internet disponible,
 * este script agregará una fila por material a la hoja "Pesajes".
 */

const SHEET_NAME = 'Pesajes';

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(['Fecha', 'Empresa', 'Supervisor', 'Cédula supervisor', 'Recuperadores', 'Material', 'Unidad', 'Pesadas', 'Peso neto', 'Registrado el']);
      sheet.setFrozenRows(1);
    }

    const data = JSON.parse(e.postData.contents);
    const now = new Date();

    data.materials.forEach(function (m) {
      sheet.appendRow([
        data.date,
        data.company || '',
        data.operator || '',
        data.operatorCedula || '',
        data.recuperadores || '',
        m.material,
        m.unit,
        m.count,
        m.net,
        now
      ]);
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput('El endpoint está activo. Usa POST desde la app para enviar datos.');
}
