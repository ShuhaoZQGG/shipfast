import { Resend } from "resend";

const resend = new Resend(process.env.EMAIL_SERVER_PASSWORD);

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail({ to, subject, html, from }: SendEmailOptions) {
  try {
    const { data, error } = await resend.emails.send({
      from: from || process.env.EMAIL_FROM || "onboarding@resend.dev",
      to,
      subject,
      html,
    });

    if (error) {
      console.error("Error sending email:", error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}

// Email templates
export const emailTemplates = {
  welcome: (name: string) => ({
    subject: "Welcome to ShipFast!",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; background: #3b82f6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to ShipFast! 🚀</h1>
            </div>
            <div class="content">
              <p>Hi ${name},</p>
              <p>Thanks for joining ShipFast! We're excited to have you on board.</p>
              <p>You now have access to:</p>
              <ul>
                <li>Complete Next.js boilerplate</li>
                <li>Authentication & payment integration</li>
                <li>Email & database setup</li>
                <li>Landing page templates</li>
                <li>Lifetime updates</li>
              </ul>
              <p>
                <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" class="button">
                  Go to Dashboard
                </a>
              </p>
              <p>Need help? Reply to this email or join our Discord community.</p>
              <p>Happy shipping! 🎉</p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} ShipFast. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }),

  paymentSuccess: (name: string, amount: string) => ({
    subject: "Payment Successful - Welcome to ShipFast Pro!",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; background: #3b82f6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
            .amount { font-size: 24px; font-weight: bold; color: #10b981; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Payment Successful! ✅</h1>
            </div>
            <div class="content">
              <p>Hi ${name},</p>
              <p>Your payment of <span class="amount">${amount}</span> was successful!</p>
              <p>You now have full access to all ShipFast features. Start building your next big thing!</p>
              <p>
                <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" class="button">
                  Access Dashboard
                </a>
              </p>
              <p>Questions? We're here to help. Just reply to this email.</p>
              <p>Let's ship something awesome! 🚀</p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} ShipFast. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }),
};
