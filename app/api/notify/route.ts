import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { Twilio } from 'twilio';
import { ai, GEMINI_MODEL } from '@/lib/gemini';

// Reusable transporter instance (connection pooling)
let emailTransporter: nodemailer.Transporter | null = null;

function getEmailTransporter() {
  if (!emailTransporter && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    emailTransporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      pool: true,
      maxConnections: 1,
      maxMessages: 100,
      rateDelta: 1000,
      rateLimit: 5,
    });
  }
  return emailTransporter;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Input validation
    if (!body.name || !body.email) {
      return NextResponse.json(
        { success: false, error: 'Name and email required' },
        { status: 400 }
      );
    }

    // Generate AI welcome message with timeout
    const prompt = `
    Create a warm, encouraging welcome message for a new student.
    Keep it concise (2-3 sentences), professional and friendly.
    
    Name: ${body.name}
    Subject Interest: ${body.subject || 'Education'}
    `;

    let welcomeMessage = '';
    try {
      const aiResponse = await Promise.race([
        ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: prompt,
          config: {
            temperature: 0.7,
            maxOutputTokens: 150,
          },
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('AI generation timeout')), 10000)
        ),
      ]);
      welcomeMessage = (aiResponse as any).text || 'Welcome to EduGeeks!';
    } catch (aiError) {
      // Fallback message if AI fails
      welcomeMessage = `Welcome to EduGeeks, ${body.name}! We're excited to help you learn.`;
    }

    // Prepare notification results
    const results = {
      email: false,
      sms: false,
      errors: [] as string[],
    };

    // Send Email Notification
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = getEmailTransporter();
        if (transporter) {
          await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: body.email,
            subject: '🎓 Welcome to EduGeeks - Your AI Learning Partner!',
            html: `
              <div style="font-family: 'DM Sans', sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #C2704B;">Welcome to EduGeeks!</h2>
                <p><strong>Hi ${body.name},</strong></p>
                <p style="line-height: 1.6;">${welcomeMessage}</p>
                <p style="margin-top: 20px;">
                  <strong>What you can do now:</strong><br>
                  ✓ Ask questions to our AI assistant<br>
                  ✓ Generate practice quizzes<br>
                  ✓ Summarize your study notes
                </p>
                <p style="margin-top: 20px; color: #6B5F58;">
                  Start learning at: <a href="https://edugeeks.example.com">EduGeeks</a>
                </p>
              </div>
            `,
          });
          results.email = true;
        }
      } catch (emailError) {
        const errorMsg = emailError instanceof Error ? emailError.message : 'Unknown email error';
        results.errors.push(`Email failed: ${errorMsg}`);
        console.error('Email error:', errorMsg);
      }
    }

    // Send SMS/WhatsApp Notification (Twilio)
    if (process.env.TWILIO_SID && process.env.TWILIO_AUTH_TOKEN && body.phone) {
      try {
        const client = new Twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
        const formattedPhone = body.phone.startsWith('+') ? body.phone : `+${body.phone}`;
        
        // Try SMS (more reliable than WhatsApp for now)
        try {
          await client.messages.create({
            from: process.env.TWILIO_PHONE!,
            to: formattedPhone,
            body: `Hi ${body.name}! 🎓\n\n${welcomeMessage}\n\nVisit EduGeeks to start learning!`,
          });
          results.sms = true;
        } catch (smsErr) {
          const errorMsg = smsErr instanceof Error ? smsErr.message : 'Unknown SMS error';
          results.errors.push(`SMS failed: ${errorMsg}`);
          console.error('SMS error:', errorMsg);
        }
      } catch (twilioError) {
        const errorMsg = twilioError instanceof Error ? twilioError.message : 'Unknown Twilio error';
        results.errors.push(`Twilio error: ${errorMsg}`);
        console.error('Twilio error:', errorMsg);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Registration notifications processed',
      notifications: results,
      aiMessage: welcomeMessage,
    });
  } catch (error) {
    console.error('Notification error:', error);

    // Don't fail registration if notifications fail
    return NextResponse.json(
      {
        success: true,
        message: 'Registration completed (notifications may have failed)',
      },
      { status: 200 }
    );
  }
}
