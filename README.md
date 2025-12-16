# React Email Sender 📧

A Node.js-based email sender that uses React components as email templates. This project allows you to design reusable, maintainable email templates in JSX and send them using Nodemailer (Gmail SMTP).

---

## ✨ Features

- Write email templates using React JSX  
- Reusable and easy-to-update email components  
- Send emails via Gmail App Password  
- Supports multiple templates (e.g. recruiter email, interview follow-up)  
- Clean separation of email content and sending logic  

---

## 🛠 Tech Stack

- Node.js  
- React  
- Nodemailer  
- @react-email/render  
- Babel (@babel/register)  

---

## 📁 Project Structure
```text
react-email-sender/
│
├── emails/
│ ├── RecruiterEmail.jsx
│ └── InterviewFollowUpEmail.jsx
│
├── sendEmail.cjs
├── package.json
└── README.md 
````


---

## 🚀 Getting Started

### Clone the repository

git clone https://github.com/your-username/react-email-sender.git

cd react-email-sender

### Install dependencies
npm install  

---

## 🔐 Environment Setup

Create a `.env` file in the root directory:


GMAIL_USER=your-email@gmail.com

GMAIL_APP_PASSWORD=your-app-password


Use a Gmail **App Password**, not your normal Gmail password.

---

## 📧 Sending an Email

Run the following command:
node sendEmail.cjs


This will:
- Render the selected React email template  
- Convert it to HTML  
- Send it via Gmail SMTP  

---

## 🧩 Switching Email Templates

In `sendEmail.cjs`, import and render the required template:

```js
const RecruiterEmail = require("./emails/RecruiterEmail.jsx").default;
// OR
const InterviewFollowUpEmail = require("./emails/InterviewFollowUpEmail.jsx").default;

Then update the render call:
const html = await render(
  React.createElement(InterviewFollowUpEmail, { name: "Priyanka" })
); 
````

📌 Use Cases

Job application emails

Interview follow-ups

Professional outreach emails

Automated email workflows with custom templates

🔒 Security Notes

Before making this project public:

Do NOT commit .env

Do NOT hardcode email or app passwords

Add .env to .gitignore

📄 License

MIT License

👩‍💻 Author

Shalwi Kumari

Associate Software Engineer

React | UI Development | Product Engineering














