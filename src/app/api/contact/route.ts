import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, inquiryType, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'osebenyaigoti@gmail.com';
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    // Log received submission on server console
    console.log('[Contact Form Submission Received]', {
      name,
      email,
      inquiryType: inquiryType || 'General Inquiry',
      message,
      targetRecipient: recipientEmail,
      timestamp: new Date().toISOString(),
    });

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #ff6b00; margin-top: 0;">New Website Inquiry - Afritech Code Haus</h2>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 15px 0;" />
          <p><strong>Inquiry Type:</strong> ${inquiryType || 'General Inquiry'}</p>
          <p><strong>Sender Name:</strong> ${name}</p>
          <p><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Date & Time:</strong> ${new Date().toLocaleString()}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 15px 0;" />
          <h3 style="color: #334155; margin-bottom: 8px;">Message:</h3>
          <p style="background-color: #f8fafc; padding: 15px; border-radius: 6px; white-space: pre-wrap; color: #1e293b; border: 1px solid #e2e8f0;">${message}</p>
        </div>
      `;

      await transporter.sendMail({
        from: `"Afritech Website" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `[Inquiry: ${inquiryType || 'General'}] From ${name}`,
        text: `New Inquiry from ${name} (${email})\nInquiry Type: ${inquiryType}\n\nMessage:\n${message}`,
        html: htmlContent,
      });
    } else {
      console.log(
        `[Notice] Email forwarding target set to ${recipientEmail}. Add SMTP_USER and SMTP_PASS in .env.local to send live emails.`
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you for your message! Our team will get back to you shortly.',
    });
  } catch (error: any) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}
