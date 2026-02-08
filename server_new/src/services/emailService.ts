import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    // For development, we can use Ethereal or just console.log if no credentials
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT || '587'),
    auth: {
        user: process.env.SMTP_USER || 'ethereal_user',
        pass: process.env.SMTP_PASS || 'ethereal_pass'
    }
});

export const sendVerificationEmail = async (email: string, token: string) => {
    const verificationUrl = `${process.env.CLIENT_URL || 'http://localhost:3000'}/verify-email?token=${token}`;

    const mailOptions = {
        from: '"TMA Admin" <admin@tma.com>',
        to: email,
        subject: 'Verify Your Email - Timaru Malayalee Association',
        html: `
            <div style="font-family: Arial, sans-serif; max-w-600px; margin: 0 auto;">
                <h2 style="color: #006A4E;">Welcome to TMA!</h2>
                <p>Please click the button below to verify your email address and complete your registration.</p>
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${verificationUrl}" style="background-color: #D4AF37; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">Verify Email</a>
                </div>
                <p>If the button doesn't work, copy and paste this link:</p>
                <p><a href="${verificationUrl}">${verificationUrl}</a></p>
                <p>Best Regards,<br>TMA Team</p>
            </div>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log("Message sent: %s", info.messageId);
        // Preview only available when sending through an Ethereal account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } catch (error) {
        console.error("Error sending email:", error);
        // Fallback for development: Log the link so user can proceed
        console.log("------------------------------------------");
        console.log("FALLBACK EMAIL LINK (DEV MODE):");
        console.log(verificationUrl);
        console.log("------------------------------------------");
    }
};
