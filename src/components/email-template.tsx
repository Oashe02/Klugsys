import type * as React from "react";
import {
  Hr,
  Body,
  Head,
  Html,
  Text,
  Link,
  Heading,
  Section,
  Preview,
  Container,
} from "@react-email/components";

interface EmailTemplateAdminProps {
  email: string;
  message: string;
  lastName: string;
  firstName: string;
  phoneNumber: string;
}

export const EmailTemplateAdmin = ({
  email,
  message,
  lastName,
  firstName,
  phoneNumber,
}: EmailTemplateAdminProps) => {
  return (
    <Html>
      <Head />
      <Preview>
        New message from {firstName} {lastName}
      </Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>New Contact Message</Heading>

          <Section style={section}>
            <Text style={text}>Hello,</Text>
            <Text style={text}>
              You&apos;ve received a new message from {firstName} {lastName}.
            </Text>
          </Section>

          <Section style={messageSection}>
            <Text style={messageHeader}>Message:</Text>
            <Text style={messageContent}>{message}</Text>
          </Section>

          <Hr style={hr} />

          <Section style={section}>
            <Text style={contactHeader}>Contact Information:</Text>
            <Text style={contactItem}>
              <strong>Name:</strong> {firstName} {lastName}
            </Text>
            <Text style={contactItem}>
              <strong>Email:</strong>{" "}
              <Link href={`mailto:${email}`} style={link}>
                {email}
              </Link>
            </Text>
            <Text style={contactItem}>
              <strong>Phone:</strong> {phoneNumber}
            </Text>
          </Section>

          <Hr style={hr} />

          <Text style={footer}>
            This is an automated message. Please do not reply directly to this
            email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

interface EmailTemplateUserProps {
  firstName: string;
  lastName: string;
  companyName?: string;
}

export const EmailTemplateUser = ({
  firstName,
  lastName,
  companyName = "Univest",
}: EmailTemplateUserProps) => (
  <Html>
    <Head />
    <Preview>Thank you for contacting us, {firstName}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Message Received</Heading>

        <Section style={section}>
          <Text style={text}>
            Dear {firstName} {lastName},
          </Text>
          <Text style={text}>
            Thank you for reaching out to us. We have received your message and
            appreciate your interest.
          </Text>
          <Text style={text}>
            A member of our team will review your inquiry and get back to you
            shortly. We strive to respond to all messages within 24-48 business
            hours.
          </Text>
        </Section>

        <Hr style={hr} />

        <Section style={section}>
          <Text style={text}>
            If you have any urgent matters or additional information to share,
            please don&apos;t hesitate to reply to this email.
          </Text>
          <Text style={text}>We look forward to connecting with you soon.</Text>
        </Section>

        <Hr style={hr} />

        <Text style={text}>Best regards,</Text>
        <Text style={signatureText}>{companyName}</Text>

        <Text style={footer}>
          This is an automated confirmation. Your message has been received and
          is being processed.
        </Text>
      </Container>
    </Body>
  </Html>
);

// Styles
const main: React.CSSProperties = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
  padding: "20px 0",
};

const container: React.CSSProperties = {
  backgroundColor: "#ffffff",
  border: "1px solid #e6ebf1",
  borderRadius: "5px",
  margin: "0 auto",
  padding: "20px",
  width: "100%",
  maxWidth: "600px",
};

const h1: React.CSSProperties = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "30px 0",
  padding: "0",
  textAlign: "center" as const,
};

const section: React.CSSProperties = {
  margin: "20px 0",
};

const text: React.CSSProperties = {
  color: "#333",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "16px 0",
};

const signatureText: React.CSSProperties = {
  color: "#333",
  fontSize: "16px",
  fontWeight: "bold",
  lineHeight: "24px",
  margin: "16px 0",
};

const messageSection: React.CSSProperties = {
  backgroundColor: "#f9f9f9",
  borderRadius: "4px",
  padding: "15px",
  margin: "20px 0",
};

const messageHeader: React.CSSProperties = {
  color: "#333",
  fontSize: "16px",
  fontWeight: "bold",
  margin: "0 0 10px 0",
};

const messageContent: React.CSSProperties = {
  color: "#555",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0",
  whiteSpace: "pre-line" as const,
};

const contactHeader: React.CSSProperties = {
  color: "#333",
  fontSize: "18px",
  fontWeight: "bold",
  margin: "0 0 15px 0",
};

const contactItem: React.CSSProperties = {
  color: "#555",
  fontSize: "14px",
  lineHeight: "20px",
  margin: "8px 0",
};

const link: React.CSSProperties = {
  color: "#2754C5",
  textDecoration: "underline",
};

const hr: React.CSSProperties = {
  borderColor: "#e6ebf1",
  margin: "20px 0",
};

const footer: React.CSSProperties = {
  color: "#8898aa",
  fontSize: "12px",
  lineHeight: "16px",
  margin: "20px 0 0 0",
  textAlign: "center" as const,
};
