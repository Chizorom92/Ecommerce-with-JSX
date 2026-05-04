import express from "express";
import nodemailer from "nodemailer"
import cors from 'cors'

const app = express();
const PORT = 3000;
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:5173' // Replace with your frontend URL
   // Allow only POST requests
}));

app.post("/api/send-email", async (req, res) => {
  const { userEmail, subject, html } = req.body;
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: true,
    auth: {
      user: "bmaurice367@gmail.com",
      pass: "flvg zzoo pwsc ltbu",
    },
  });

  try {
    await transporter.sendMail({
      from: `shoppingCart<info@shoppingcart.com>`,
      to: userEmail,
      subject: subject,
      html: html,

    })

    res.json({ status: 200, success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
})

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
