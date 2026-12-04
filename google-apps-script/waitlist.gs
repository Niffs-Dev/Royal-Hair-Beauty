/**
 * Royal Hair Beauty waitlist receiver.
 *
 * Paste this into the Google Sheet's Extensions → Apps Script editor and deploy
 * it as a web app. See google-apps-script/README.md for the full setup.
 *
 * The website's server sends: { secret, email, source }
 * This script replies with:    { result: "added" | "duplicate" | "error", error? }
 */

// Name of the tab (not the file) that signups are written to. It's created if missing.
const SHEET_NAME = "Royal Hair Beauty Waitlist";
const HEADERS = ["Timestamp", "Email", "Source"];
const EMAIL_PATTERN =
  /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ result: "error", error: "bad_request" });
  }

  const secret = PropertiesService.getScriptProperties().getProperty("WAITLIST_SECRET");
  if (!secret || body.secret !== secret) {
    return json({ result: "error", error: "unauthorized" });
  }

  const email = String(body.email || "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return json({ result: "error", error: "invalid_email" });
  }
  const source = String(body.source || "website").replace(/[^a-z-]/g, "").slice(0, 50);

  // Serialise writes so simultaneous signups can't race each other.
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet();
    const lastRow = sheet.getLastRow();

    if (lastRow > 1) {
      const existing = sheet
        .getRange(2, 2, lastRow - 1, 1)
        .createTextFinder(email)
        .matchEntireCell(true)
        .findNext();
      if (existing) return json({ result: "duplicate" });
    }

    sheet.appendRow([new Date(), email, source]);
    return json({ result: "added" });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
