//  Enable Babel for JSX/ESM support
require("dotenv").config();
require("@babel/register")({
  extensions: [".js", ".jsx"],
});

// Import everything AFTER enabling Babel
const nodemailer = require("nodemailer");
const { render } = require("@react-email/render");
const React = require("react");
const RecruiterEmail = require("./emails/RecruiterEmail.jsx").default;
const InterviewFollowUpEmail = require("./emails/InterviewFollowUpEmail.jsx").default;

//  Gmail SMTP setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

//  Main function
async function main() {
  // const html = await  render(React.createElement(RecruiterEmail, { name: "Piyanka" }));
  const recruiterName = process.argv[2] || "Recruiter";

  const html = await render(
    React.createElement(InterviewFollowUpEmail, { name: recruiterName })
  );
  const info = await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: process.env.DEFAULT_TO_EMAIL,
    subject: "Follow up for Product Development opportunity",
    html,
  });

  console.log(" Email sent successfully!");
  console.log("Message ID:", info.messageId);
}

main().catch(console.error);
