import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',      
  port: 587,                    
  secure: false,   
  service:'gmail',           
  auth: {
    user: "upparakishore555@gmail.com",    
    pass: "blhjystsmdjihtqy",   
  },
});

export async function sendEmail(to,subject,html) {
  try {
    await transporter.sendMail({
      from: `"Your Service App" <${process.env.EMAIL_USER}>`,
      to:to,
      subject:subject,
      html: html
    });
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

