/**
 * Google Apps Script for Hospital Queue Two-Way Synchronization
 * 
 * Target Google Sheet: https://docs.google.com/spreadsheets/d/1Y_XmL3hLkM9t1StZz3T-z_hWHHV_CkY42cX5Z5ay6zE/edit?usp=sharing
 * 
 * Instructions to Deploy (Optional for School Project Presentation):
 * 1. Open your Google Sheet.
 * 2. Click Extensions > Apps Script.
 * 3. Replace the content with this code.
 * 4. Click Deploy > New deployment > Web App > Who has access: Anyone.
 * 5. You now have a live cloud webhook for the Hospital Queue Management app!
 */

function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  return ContentService.createTextOutput(JSON.stringify({ status: "success", rows: data }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var payload = JSON.parse(e.postData.contents);
    
    // Append patient row: [Name, Type, Queue No, Start Time, End Time, Duration, Duration (Min)]
    sheet.appendRow([
      payload.name || "Patient",
      payload.patientType || "New",
      payload.queuePosition || (sheet.getLastRow()),
      Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "hh:mm a"),
      "", // Pending end time
      "0:15:00",
      payload.predictedWait || 15.00
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ status: "success", message: "Patient appended to Google Sheet." }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
