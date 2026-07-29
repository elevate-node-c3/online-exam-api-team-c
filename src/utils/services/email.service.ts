import nodemailer from "nodemailer";
import { env } from "../../config/env"; 

export const SendEmail = async ({ to, subject, html }: { to: string; subject: string; html: string }) => {
  const transportOptions = {
    service: "gmail",
    auth: {
      user: env.smtp.user, 
      pass: env.smtp.pass, 
    },
    tls: { rejectUnauthorized: false }
  };

  const transporter = nodemailer.createTransport(transportOptions);

  const info = await transporter.sendMail({
    from: env.smtp.from, 
    to,
    subject,
    html
  });
};