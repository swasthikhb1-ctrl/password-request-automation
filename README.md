# password-request-automation
🔐 Password Request Automation

A Google Apps Script automation project that creates professional password reset request emails directly from Google Sheets.(No API cost)

The project is designed to reduce repetitive email-writing work by allowing users to enter request details in a Google Sheet and create a Gmail draft with a single click.

🚀 Features

- 📋 Collect employee and request information from Google Sheets
- 📧 Automatically create Gmail email drafts
- 📝 Generate a professional email subject and body
- 🔘 One-click email draft creation
- 🔒 Password reset/access request workflow
- ⚡ Simple and easy-to-use interface
- ☁️ Built entirely with Google Apps Script

🔄 Workflow

Google Sheets
     ↓
Enter Request Details
     ↓
Click "DRAFT MAIL"
     ↓
Google Apps Script
     ↓
Generate Email
     ↓
Gmail Draft
     ↓
Review & Send

📊 Google Sheet Structure

The automation uses the following fields:

Field| Description
Employee Name| Name of the employee
Employee ID| Employee identification number
Portal| System or portal requiring access
Reason| Reason for requesting password reset
Recipient Email| Email address of the recipient

Example

Information| Example
Employee Name| John Doe
Employee ID| EMP001
Portal| Example Portal
Reason| Unable to login
Recipient Email| manager@example.com

«Example information is used for demonstration purposes. No real employee or company information should be stored in a public repository.»

🛠️ Technologies Used

- Google Apps Script
- Google Sheets
- Gmail
- JavaScript
- Google Workspace

📧 Example Email

Subject:

Password Reset Request - Example Portal

Email body:

Dear Sir/Madam,

I am unable to access the Example Portal due to a password issue.

Employee Name: John Doe
Employee ID: EMP001
Portal: Example Portal
Reason: Unable to login

Could you please reset my password or provide the necessary procedure to regain access?

Please let me know if any additional information is required from my side.

Thank you for your support.

Regards,
John Doe

⚙️ How It Works

1. Open the Google Sheet.
2. Enter the required employee information.
3. Enter the portal/system name.
4. Enter the reason for the request.
5. Enter the recipient's email address.
6. Click the DRAFT MAIL button.
7. Google Apps Script processes the information.
8. A Gmail draft is automatically created.
9. Review the email and send it manually.

📁 Project Structure

password-request-automation/
│
├── Code.gs
├── appsscript.json
├── README.md
└── screenshots/

🔐 Security

This project creates email drafts but does not automatically send emails.

Do not upload sensitive information such as:

- Passwords
- API keys
- Personal email addresses
- Employee IDs
- Company confidential information
- Authentication credentials

Use dummy/example information when demonstrating the project publicly.

🎯 Purpose

This project demonstrates how Google Apps Script can be used to automate repetitive office workflows and integrate Google Sheets with Gmail.

It can also serve as a foundation for developing more advanced request-management automation systems.

🔮 Future Improvements

Planned improvements include:

- [ ] Multiple request types
- [ ] Input validation
- [ ] Request history
- [ ] Email status tracking
- [ ] Automatic request ID generation
- [ ] Professional dashboard
- [ ] Email templates
- [ ] Admin approval workflow
- [ ] Automated reporting

👨‍💻 Author

Swasthik H B

Screenshot for refarence:
<img width="832" height="767" alt="Screenshot 2026-08-19 125138" src="https://github.com/user-attachments/assets/992b6fcf-5742-406e-b1f2-2ada0a7e3395" />

<img width="1872" height="917" alt="Screenshot 2026-08-19 125313" src="https://github.com/user-attachments/assets/599a1233-0d64-44d5-b23d-f571f4f2bab1" />



Built as a practical Google Apps Script automation project.

---

⭐ If you find this project useful, consider giving the repository a star!
