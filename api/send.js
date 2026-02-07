import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { namn, email, telefon, meddelande } = req.body;

  if (!namn || !email || !meddelande) {
    return res.status(400).json({ error: 'Namn, e-post och meddelande krävs.' });
  }

  try {
    await resend.emails.send({
      from: 'Luftexperten Kontakt <noreply@luftexperten.nu>',
      to: 'akbar@luftexperten.nu',
      replyTo: email,
      subject: `Ny förfrågan från ${namn}`,
      html: `
        <h2>Ny kontaktförfrågan från hemsidan</h2>
        <p><strong>Namn:</strong> ${namn}</p>
        <p><strong>E-post:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${telefon || 'Ej angivet'}</p>
        <hr>
        <p><strong>Meddelande:</strong></p>
        <p>${meddelande.replace(/\n/g, '<br>')}</p>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Resend error:', error);
    return res.status(500).json({ error: 'Kunde inte skicka meddelandet.' });
  }
}
