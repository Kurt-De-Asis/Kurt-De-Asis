import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { personalInfo } from '@/constants/data';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTHS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitize(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;

  if (typeof payload.website === 'string' && payload.website.trim()) {
    return NextResponse.json({ message: 'Message sent successfully!' }, { status: 200 });
  }

  const { name, email, subject, message } = payload;

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string'
  ) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
  }

  const cleanName = sanitize(name);
  const cleanEmail = sanitize(email);
  const cleanSubject = sanitize(subject);
  const cleanMessage = message.trim();

  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
  }

  if (
    cleanName.length > MAX_LENGTHS.name ||
    cleanEmail.length > MAX_LENGTHS.email ||
    cleanSubject.length > MAX_LENGTHS.subject ||
    cleanMessage.length > MAX_LENGTHS.message
  ) {
    return NextResponse.json({ error: 'One or more fields are too long.' }, { status: 400 });
  }

  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: `The contact form is temporarily unavailable. Please email ${personalInfo.email} directly.`,
      },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: personalInfo.email,
      subject: `Portfolio Contact: ${cleanSubject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>New Contact Form Submission</h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
          </div>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px;">
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(cleanMessage).replace(/\n/g, '<br />')}</p>
          </div>
        </div>
      `,
      replyTo: cleanEmail,
    });

    if (error) {
      console.error('Resend send error:', error.message);
      return NextResponse.json(
        { error: 'Failed to send your message. Please email me directly.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: 'Message sent successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Contact form error:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      { error: 'Failed to send your message. Please email me directly.' },
      { status: 500 }
    );
  }
}
