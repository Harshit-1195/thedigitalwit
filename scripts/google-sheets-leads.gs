/**
 * thedigitalwit: adds each contact-form enquiry to the "Enquiries" tab of this Google Sheet.
 *
 * Setup (once): in the sheet, Extensions > Apps Script, replace everything with this file,
 * put the secret below, Save, then Deploy > New deployment > Web app,
 * "Execute as: Me", "Who has access: Anyone", Deploy, and copy the Web app URL.
 * In Vercel, set LEADS_SHEET_WEBHOOK_URL (that URL) and LEADS_SHEET_WEBHOOK_SECRET (the same secret).
 */
const SECRET = "PASTE_THE_SECRET_HERE";
const TAB = "Enquiries";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!SECRET || SECRET === "PASTE_THE_SECRET_HERE" || d.secret !== SECRET) return reply({ ok: false, error: "unauthorized" });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
    if (!sheet) return reply({ ok: false, error: "missing tab " + TAB });

    // Text that starts with = + - or @ would run as a formula; the apostrophe keeps it as text.
    const text = (v) => {
      const s = v == null ? "" : String(v);
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };

    sheet.appendRow([
      new Date(d.receivedAt || Date.now()),
      "",
      text(d.name),
      text(d.email),
      text(d.phone),
      text(d.company),
      text(d.website),
      text(d.region),
      text(d.services),
      text(d.budget),
      text(d.message),
      text(d.source),
      "New",
    ]);
    // Week starting (Monday) for the row just added, so the "By week" tab can group it.
    const row = sheet.getLastRow();
    sheet.getRange(row, 2).setFormula("=INT(A" + row + ")-WEEKDAY(A" + row + ",3)");
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
