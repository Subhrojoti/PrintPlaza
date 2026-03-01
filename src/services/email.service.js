import nodemailer from "nodemailer";

export const sendOTPEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Print App" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify Your Account - OTP",
    html: `
      <h3>Your OTP Code</h3>
      <p>Your verification code is:</p>
      <h2>${otp}</h2>
      <p>This OTP will expire in 10 minutes.</p>
    `,
  });
};
