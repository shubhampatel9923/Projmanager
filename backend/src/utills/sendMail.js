import nodemailer from "nodemailer";
import Mailgen from "mailgen";

const mailGenerator = new Mailgen({
    theme: "default",
    product: {
        name: "ProjManagement",
        link: process.env.CLIENT_URL || "http://localhost:3000",
    },
});

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_PORT === "465",
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

/**
 * @param {Object} options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {Object} options.mailgenContent - Mailgen email body object
 */
const sendMail = async ({ to, subject, mailgenContent }) => {
    const emailHtml = mailGenerator.generate(mailgenContent);
    const emailText = mailGenerator.generatePlaintext(mailgenContent);

    await transporter.sendMail({
        from: `"ProjManagement" <${process.env.SMTP_USER}>`,
        to,
        subject,
        html: emailHtml,
        text: emailText,
    });
};

export default sendMail;
