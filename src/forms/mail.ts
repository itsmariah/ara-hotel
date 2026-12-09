import "server-only";

/**
 * Envio de e-mail pelo Resend (API REST, sem SDK).
 * Sem RESEND_API_KEY, MAIL_FROM e um destinatário, o site fica em modo de demonstração:
 * o formulário funciona, mas nada é enviado (e a tela avisa).
 */
export function mailConfig(fallbackTo?: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const to = process.env.MAIL_TO || fallbackTo;
  return apiKey && from && to ? { apiKey, from, to } : undefined;
}

type Mail = { subject: string; text: string; replyTo: string };

export async function sendMail(config: NonNullable<ReturnType<typeof mailConfig>>, mail: Mail) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    // O corpo da resposta pode ter detalhes da conta: vai só para o log do servidor.
    console.error("Resend:", response.status, await response.text().catch(() => ""));
    throw new Error("mail-failed");
  }
}
