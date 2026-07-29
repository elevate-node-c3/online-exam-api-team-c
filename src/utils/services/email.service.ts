import nodemailer from "nodemailer";

export const SendEmail = ({ to, subject, html }: { to: string, subject: string, html: string }) => {
  const transportOptions = {
    service: "gmail", 
    auth: {
       user: process.env.EMAIL,
       pass: process.env.PASS
    },
    tls: { rejectUnauthorized: false }
  }
  const transporter = nodemailer.createTransport(transportOptions)
  const main = async () => {
    const info = await transporter.sendMail({
      from: `Social App${process.env.EMAIL}`,
      to,
      subject,
      html
    })
  }
  main().catch((error)=>{
    console.log(error)
  })
}