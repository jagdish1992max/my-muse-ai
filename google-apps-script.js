/**
 * FREE GOOGLE SHEETS CLOUD SYNC FOR MUSE AI v3
 * Setup (2 minutes, 100% free):
 * 1. Create a new Google Sheet -> Extensions -> Apps Script
 * 2. Delete old code and paste this entire script
 * 3. Click Deploy -> New deployment -> Web app
 * 4. Execute as: Me | Who has access: Anyone
 * 5. Copy the Web App URL and paste it in Muse AI -> Connect -> Cloud Sync URL
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var body = e.postData ? e.postData.contents : "{}";
  sheet.getRange("A1").setValue("muse_ai_backup_v3");
  sheet.getRange("B1").setValue(new Date().toISOString());
  sheet.getRange("A2").setValue(body);
  return ContentService.createTextOutput(JSON.stringify({ ok: true, updatedAt: new Date().toISOString() }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var raw = sheet.getRange("A2").getValue() || "{}";
  return ContentService.createTextOutput(raw)
    .setMimeType(ContentService.MimeType.JSON);
}
