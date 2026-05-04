
// import nodemailer from "nodemailer";
// import dotenv from "dotenv";



// class EmailService {
//   // private transporter;
//   // private templateDir;

//   constructor() {
//       this.env = dotenv.config()
//       this.transporter = nodemailer.createTransport({})

//     this.transporter = nodemailer.createTransport({
//       // host: process.env.EMAIL_HOST || "smtp.gmail.com",
//       host: "gmail" || "smtp.gmail.com",

//       post: "587",

//       secure: "true",

//       auth: {
//         user: "bmaurice367@gmail.com",
//         pass: "flvg zzoo pwsc ltbu",
//       }
//     });
    
//   }
//      sendEmail = ({userEmail, subject, html}) => {
//       try {
//         console.log("Email message");

//         const mailOption = {
//           from: `ShoppingCart <info@shoppingcart.com>`,

//           top: `${userEmail}`,

//           subject: `${subject}`,

//           html: `${html}` ,
//         };

//         const info = this.transporter.sendEmail(mailOption);
//         console.log("email sent:", info)
//         console.log("message ID:", info.message)
//       } catch (error) {
//         {
//           console.error(`Email sending failed:`, error);
//         }
//       }
//     };
//   }




// export const emailService = new EmailService();