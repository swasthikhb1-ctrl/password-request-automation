function createPasswordRequestDraft() {

  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName("Request");

  const employeeName = sheet.getRange("B2").getValue();
  const employeeID = sheet.getRange("B3").getValue();
  const portal = sheet.getRange("B4").getValue();
  const reason = sheet.getRange("B5").getValue();
  const recipientEmail = sheet.getRange("B6").getValue();

  const subject = "Password Reset Request - " + portal;

  const body =
    "Dear Sir/Madam,\n\n" +

    "I am unable to access the " + portal +
    " due to a password issue.\n\n" +

    "Employee Name: " + employeeName + "\n" +
    "Employee ID: " + employeeID + "\n" +
    "Portal: " + portal + "\n" +
    "Reason: " + reason + "\n\n" +

    "Could you please reset my password or provide the necessary procedure to regain access?\n\n" +

    "Please let me know if any additional information is required from my side.\n\n" +

    "Thank you for your support.\n\n" +

    "Regards,\n" +
    employeeName;

  GmailApp.createDraft(
    recipientEmail,
    subject,
    body
  );

  Logger.log("Gmail draft created successfully!");
}