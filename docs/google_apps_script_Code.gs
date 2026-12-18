// FLEXploDIA download registrations -> Google Sheet.
// Paste this into Extensions > Apps Script of your Google Sheet, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Copy the Web app URL into index.html (SHEET_URL).

const SHEET_NAME = 'Registrations';
const HEADERS = ['Time', 'Name', 'Email', 'Institution', 'Company', 'Version', 'Page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);                    // two people registering at once never overwrite each other
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }
    const p = (e && e.parameter) || {};
    sheet.appendRow([
      new Date(),
      clean(p.name), clean(p.email), clean(p.institution), clean(p.company),
      clean(p.version), clean(p.page)
    ]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

// Short, plain text only. A value starting with = + - or @ is stored as text, so nobody can
// put a spreadsheet formula into your sheet through the form.
function clean(value) {
  let s = String(value || '').trim().slice(0, 200);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
