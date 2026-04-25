import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { name, email, subject, message } = await req.json();

  const token        = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumId   = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const recipient    = process.env.WHATSAPP_RECIPIENT_NUMBER;

  if (!token || !phoneNumId || !recipient) {
    return NextResponse.json({ error: 'WhatsApp not configured' }, { status: 500 });
  }

  const body = [
    '*New Enquiry — Adnora Website*',
    '',
    `*Name:* ${name}`,
    `*Email:* ${email}`,
    `*Subject:* ${subject}`,
    '',
    '*Message:*',
    message,
  ].join('\n');

  const res = await fetch(
    `https://graph.facebook.com/v19.0/${phoneNumId}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: recipient,
        type: 'text',
        text: { body },
      }),
    }
  );

  if (!res.ok) {
    const err = await res.text();
    console.error('WhatsApp API error:', err);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
