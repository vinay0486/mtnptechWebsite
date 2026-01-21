import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('resume');
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const position = formData.get('position') || 'General Application';

        // Validate file exists
        if (!file) {
            return NextResponse.json(
                { error: 'No file uploaded' },
                { status: 400 }
            );
        }

        // Validate required fields
        if (!name || !email) {
            return NextResponse.json(
                { error: 'Name and email are required' },
                { status: 400 }
            );
        }

        // Validate file type (PDF only)
        if (file.type !== 'application/pdf') {
            return NextResponse.json(
                { error: 'Only PDF files are accepted' },
                { status: 400 }
            );
        }

        // Validate file size (max 5MB)
        const maxSize = 5 * 1024 * 1024; // 5MB in bytes
        if (file.size > maxSize) {
            return NextResponse.json(
                { error: 'File size must be less than 5MB' },
                { status: 400 }
            );
        }

        // Convert file to buffer
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Configure nodemailer transporter with Gmail SMTP
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER, // Your Gmail address
                pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (not regular password)
            },
        });

        // Email options
        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: process.env.CAREERS_EMAIL || process.env.GMAIL_USER, // Where to receive resumes
            subject: `New Resume Submission - ${name}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">New Resume Submission</h2>
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
            <p><strong>Position:</strong> ${position}</p>
          </div>
          <p style="color: #6b7280;">Resume attached as PDF.</p>
        </div>
      `,
            attachments: [
                {
                    filename: `${name.replace(/\s+/g, '_')}_Resume.pdf`,
                    content: buffer,
                    contentType: 'application/pdf',
                },
            ],
        };

        // Send email
        await transporter.sendMail(mailOptions);

        // Send confirmation email to applicant
        const confirmationOptions = {
            from: process.env.GMAIL_USER,
            to: email,
            subject: 'Resume Received - Micro Technologies',
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Thank You for Your Application!</h2>
          <p>Dear ${name},</p>
          <p>We have received your resume for the <strong>${position}</strong> position.</p>
          <p>Our team will review your application and get back to you if your qualifications match our current needs.</p>
          <br>
          <p>Best regards,<br><strong>Micro Technologies Team</strong></p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <p style="color: #6b7280; font-size: 12px;">This is an automated confirmation email.</p>
        </div>
      `,
        };

        await transporter.sendMail(confirmationOptions);

        return NextResponse.json(
            {
                success: true,
                message: 'Resume submitted successfully! Check your email for confirmation.'
            },
            { status: 200 }
        );

    } catch (error) {
        console.error('Error uploading resume:', error);
        return NextResponse.json(
            { error: 'Failed to submit resume. Please try again later.' },
            { status: 500 }
        );
    }
}
