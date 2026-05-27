import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config(); // add this

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        type: "OAuth2",
        user: process.env.GOOGLE_USER,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    },
});

transporter
    .verify()
    .then(() => console.log("Email server is ready to send messages"))
    .catch((error) => console.error("Error connecting to email server:", error));

export async function sendEmail({ to, subject, html, text = "" }) {
    try {
        const details = await transporter.sendMail({
            from: process.env.GOOGLE_USER,
            to,
            subject,
            html,
            text
        });

        console.log("Email sent:", details.messageId);
        return "email sent successfully to " + to;
    } catch (error) {
        console.error("Error sending email:", error);
        throw error;
    }
}

export default transporter;