//  Enable Babel for JSX/ESM support
require("@babel/register")({
  extensions: [".js", ".jsx"],
});

// Import everything AFTER enabling Babel
const nodemailer = require("nodemailer");
const { render } = require("@react-email/render");
const React = require("react");
const RecruiterEmail = require("./emails/RecruiterEmail.jsx").default;
const InterviewFollowUpEmail = require("./emails/InterviewFollowUpEmail.jsx").default; // can use multiple template like these

//  Gmail SMTP setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your@gmail.com", // your Gmail address
    pass: "yourGmailAppPassword", // your Gmail App Password
  },
});

//  Main function
async function main() {
  const html = await render(React.createElement(InterviewFollowUpEmail, { name: "Receiver's Name" }));

  const info = await transporter.sendMail({
    from: "your@gmail.com",
    to: [
      "receiver1@gmail.com",
      "receiver2@gmail.com"
    ],
    cc: "hr@example.com, teamlead@example.com", 
    bcc: "manager@example.com",
    subject: "Subject of your Email",
    html,
  });

  console.log(" Email sent successfully!");
  console.log("Message ID:", info.messageId);
}

main().catch(console.error);
