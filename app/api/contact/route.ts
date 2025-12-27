import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Create the transporter outside the POST function to keep the pool alive
const transporter = nodemailer.createTransport({
  pool: true, // This keeps the connection open for faster subsequent sends
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // Use SSL for faster handshake on port 465
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  maxConnections: 5,
  maxMessages: 100,
  rateDelta: 1000,
  rateLimit: 5,
});

export async function POST(req: Request) {
  try {
    const { name, email, priority, message } = await req.json();

    // Use a Promise-based approach to avoid blocking the main thread
    const mailPromise = transporter.sendMail({
      from: `"${name}" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `NetSuite Inquiry [${priority}]`,
      text: `From: ${name}\nEmail: ${email}\n\n${message}`,
    });

    // Wait for the mail to send
    await mailPromise;

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("SMTP Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}