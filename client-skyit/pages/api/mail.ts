import type { NextApiRequest, NextApiResponse } from 'next'
import sgMail from '@sendgrid/mail';

sgMail.setApiKey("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");



type Data = {
  name: string,
  email: string,
  message: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const body = JSON.parse(req.body);

  const msg = {
    to: 'tirekatwillio@skyit.services', 
    from: 'tirekatwillio@skyit.services', 
    subject: 'New Message from Contact Form',
    text: `
      You have a new message from ${body.name} (${body.email}):
      ${body.message}
    `,
  };

  try {
    await sgMail.send(msg);
    res.status(200).json({ name: 'Email sent successfully', email: body.email, message: body.message });
  } catch (error: any) {
    console.error(error);

    if (error.response) {
      console.error(error.response.body)
    }

    res.status(500).json({ name: 'Error sending email', email: '', message: '' });
  }
}
