import nodemailer from "nodemailer";

type RecipientEmail = {
  to: string;
  name: string;
};

type ManualEmail = RecipientEmail & {
  subject?: string;
};

function escapeHtml(value: string) {
  return value.replace(/[<>&"']/g, (char) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[char];
  });
}

function getTransporter() {
  const smtpPort = Number(process.env.SMTP_PORT ?? 587);
  const requiredEnv = [
    "SMTP_HOST",
    "SMTP_USER",
    "SMTP_PASS",
    "MAIL_FROM",
  ].filter((key) => !process.env[key]);

  if (requiredEnv.length > 0) {
    throw new Error(`Missing email configuration: ${requiredEnv.join(", ")}.`);
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export function welcomeTemplate(name: string) {
  const safeName = escapeHtml(name);
  const dashboardUrl = `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/dashboard`;

  return `
    <div style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;color:#172033;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f7fb;padding:32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dbe7ee;">
              <tr>
                <td style="background:#172033;padding:30px 32px;color:#ffffff;">
                  <p style="margin:0 0 8px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#a7f3d0;">Bienvenido</p>
                  <h1 style="margin:0;font-size:28px;line-height:1.2;">Tu cuenta esta lista, ${safeName}</h1>
                </td>
              </tr>
              <tr>
                <td style="padding:32px;">
                  <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#334155;">
                    Gracias por registrarte. Ya puedes iniciar sesion y entrar a la pagina.
                  </p>
                  <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:#334155;">
                    Este mensaje se envia automaticamente cuando completas el formulario de registro.
                  </p>
                  <a href="${dashboardUrl}" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:10px;font-weight:700;">
                    Ir al dashboard
                  </a>
                </td>
              </tr>
              <tr>
                <td style="padding:20px 32px;background:#f8fafc;color:#64748b;font-size:13px;line-height:1.5;">
                  Si tu no creaste esta cuenta, puedes ignorar este correo.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>
  `;
}

export async function sendWelcomeEmail({ to, name }: RecipientEmail) {
  const transporter = getTransporter();

  return transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: "Bienvenido a Next Email",
    html: welcomeTemplate(name),
  });
}

export async function sendManualEmail({ to, name, subject }: ManualEmail) {
  const transporter = getTransporter();

  return transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: subject ?? "Bienvenido a Next Email",
    html: welcomeTemplate(name),
  });
}
