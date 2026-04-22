// src/lib/nodemailer.ts
import nodemailer from "nodemailer"

const {
  EMAIL_SERVER_HOST,
  EMAIL_SERVER_PORT,
  EMAIL_SERVER_USER,
  EMAIL_SERVER_PASSWORD,
  EMAIL_FROM,
} = process.env

const port = parseInt(EMAIL_SERVER_PORT || "465")

export const transporter = nodemailer.createTransport({
  host: EMAIL_SERVER_HOST,
  port: port,
  secure: port === 465,
  auth: {
    user: EMAIL_SERVER_USER, // Uses the full email from .env
    pass: EMAIL_SERVER_PASSWORD,
  },
  // Whogohost often requires this for internal routing
  authMethod: "LOGIN",
  tls: {
    rejectUnauthorized: false,
  },
})

export const emailFrom =
  EMAIL_FROM || '"RESLARC GROUP" <noreply@reslarc.com.ng>'

// Temporary verification block
transporter.verify(function (error, success) {
  if (error) {
    console.log("❌ SMTP Connection Error:", error)
  } else {
    console.log("✅ Server is ready to take our messages")
  }
})
