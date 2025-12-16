import React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Link,
} from "@react-email/components";

export default function FollowUpEmail({ name }) {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: "#f6f9fc", fontFamily: "Arial, sans-serif" }}>
        <Container
          style={{
            backgroundColor: "#ffffff",
            padding: "24px",
            borderRadius: "8px",
            maxWidth: "520px",
          }}
        >
          <Text>Hi {name},</Text>

          <Text>
            I hope you’re doing well. I’m writing to follow up on my previous
            email regarding the react developer role.
          </Text>

          <Text>
            I’m very interested in the role and would love to discuss how my
            experience in working on
            production-level applications could add value to your team.
          </Text>

          <Text>
            Please let me know if any additional information is required from my
            side.
          </Text>

          <Text>
            Looking forward to hearing from you.
          </Text>

          <Text>
            Best regards, <br />
            <strong>YOUR NAME</strong> <br />
            Designation 
          </Text>

          <Link
            href="https://www.linkedin.com/in/your-linkedin" // your linkedin profile
            style={{
              display: "inline-block",
              marginTop: "12px",
              color: "#0A66C2",
              fontWeight: "bold",
            }}
          >
            View my LinkedIn profile →
          </Link>
        </Container>
      </Body>
    </Html>
  );
}
