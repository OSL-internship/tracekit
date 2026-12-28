
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendVerificationEmail(email, otp) {
  const info = await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject: "Verify your TraceKit email",

    text: `Your TraceKit verification code is ${otp}. It expires in 5 minutes.`,

    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Welcome to TraceKit!</h2>
        <p>Your email verification code is:</p>

        <h1 style="letter-spacing: 8px;">${otp}</h1>

        <p>This code expires in 5 minutes.</p>
        <p>If you didn't request this code, ignore this email.</p>
      </div>
    `,
  });

  // Show Ethereal preview URL during development
  if (process.env.NODE_ENV !== "production") {
    console.log("Preview Email:", nodemailer.getTestMessageUrl(info));
  }

  return info;
}
