import React from "react";
import { Html } from "@react-email/html";

export default function RecruiterEmail({ name }) {
  return (
    <Html>
  <div
    style={{
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f9f9f9",
      padding: "30px",
    }}
  >
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        padding: "25px",
        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h2 style={{ color: "#2c3e50" }}>Hii {name}</h2>

      <p style={{ color: "#555", lineHeight: "1.6" }}>
        I’m <strong>Shalwi Kumari</strong>, an <strong>Associate Software Engineer</strong> at{" "}
        <strong> your org name</strong> I specialize in building efficient and scalable
        front-end applications using <strong>React.js</strong> and <strong>REST APIs</strong>, with hands-on
        experience integrating SAP-based systems.
      </p>

      <p style={{ color: "#555", lineHeight: "1.6" }}>
        I’ve contributed to projects like <strong> "xyz"</strong>, where I built reusable
        React components (tables, filters, exports, pagination) that improved development efficiency by 40%.
        I’ve also developed features such as <strong>UI translation</strong> modules, <strong>debounced search</strong>,
        and <strong>editable API-synced forms</strong> to enhance user workflows.
      </p>

      <p style={{ color: "#555", lineHeight: "1.6" }}>
        My work includes implementing <strong>Dark Mode</strong> and <strong>language customization</strong> for
        accessibility, validating API data consistency between SAP and frontend, and delivering optimized UI modules
        with faster load times.
      </p>

      <p style={{ color: "#555", lineHeight: "1.6" }}>
        I’m passionate about creating intuitive user interfaces, ensuring smooth API integration, and collaborating
        cross-functionally for high-quality releases.
      </p>

      <div style={{ marginTop: "25px", textAlign: "center" }}>
        <a
          href="https://www.linkedin.com/in/your-linkedin"
          target="_blank"
          style={{
            backgroundColor: "#0A66C2",
            color: "#ffffff",
            textDecoration: "none",
            padding: "12px 22px",
            borderRadius: "6px",
            fontWeight: "bold",
            display: "inline-block",
          }}
        >
          View My LinkedIn
        </a>
      </div>

      <p style={{ marginTop: "25px", color: "#555" }}>
        You can also reach me at <a href="mailto:your@gmail.com">your@gmail.com</a> or{" "}
        <strong>+91-9999999999</strong>.
      </p>

      <p style={{ marginTop: "25px", color: "#555" }}>Best regards,</p>
      <p style={{ fontWeight: "bold", color: "#2c3e50" }}>Shalwi Kumari</p>
      <p style={{ color: "#777", fontSize: "14px" }}>Associate Software Engineer,</p>
      <p style={{ color: "#777", fontSize: "14px" }}>xyz</p>
    </div>
  </div>
</Html>

  );
}
