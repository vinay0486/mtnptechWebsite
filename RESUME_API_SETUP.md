# Resume Upload API - Setup Guide

## 📧 Gmail SMTP Configuration

### Step 1: Enable 2-Factor Authentication

1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security**
3. Enable **2-Step Verification**

### Step 2: Generate App Password

1. Go to **Security** > **2-Step Verification**
2. Scroll down to **App passwords**
3. Select app: **Mail**
4. Select device: **Other (Custom name)** → Enter "Micro Technologies"
5. Click **Generate**
6. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

### Step 3: Configure Environment Variables

Edit `.env.local` file in your project root:

```env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=abcdefghijklmnop
CAREERS_EMAIL=careers@mtnptech.com
```

**Important:**

- Use the **App Password**, NOT your regular Gmail password
- Remove spaces from the app password
- Don't commit `.env.local` to git (already in .gitignore)

## 🚀 Testing the API

### Using the Form

1. Navigate to `/careers` page
2. Fill in the form with your details
3. Upload a PDF resume (max 5MB)
4. Click "Submit Resume"
5. Check both your inbox (for confirmation) and the careers email

### Using cURL

```bash
curl -X POST http://localhost:3000/api/upload-resume \
  -F "name=John Doe" \
  -F "email=john@example.com" \
  -F "phone=+91 98765 43210" \
  -F "position=Full Stack Developer" \
  -F "resume=@/path/to/resume.pdf"
```

### Using Postman

1. Method: POST
2. URL: `http://localhost:3000/api/upload-resume`
3. Body: form-data
   - name: John Doe
   - email: john@example.com
   - phone: +91 98765 43210 (optional)
   - position: Full Stack Developer (optional)
   - resume: [Select PDF file]

## ✅ Features

- ✓ PDF-only validation
- ✓ File size limit (5MB)
- ✓ Email sent to careers inbox with resume attached
- ✓ Automatic confirmation email to applicant
- ✓ Form validation and error handling
- ✓ Loading states and success messages
- ✓ Next.js 16 compatible

## 📝 API Response

### Success (200)

```json
{
  "success": true,
  "message": "Resume submitted successfully! Check your email for confirmation."
}
```

### Error (400/500)

```json
{
  "error": "Only PDF files are accepted"
}
```

## 🔒 Security Notes

1. Never commit `.env.local` to version control
2. Use App Passwords instead of regular passwords
3. Keep your GMAIL_APP_PASSWORD secure
4. Consider rate limiting in production
5. Add CAPTCHA for spam prevention (optional)

## 🐛 Troubleshooting

### "Invalid login" error

- Make sure 2FA is enabled
- Use App Password, not regular password
- Remove spaces from app password

### Email not sending

- Check Gmail SMTP is not blocked
- Verify environment variables are loaded
- Check Gmail "Less secure app access" settings

### File upload fails

- Verify file is PDF format
- Check file size is under 5MB
- Ensure proper form encoding (multipart/form-data)

## 📦 Dependencies

```json
{
  "nodemailer": "^6.9.x"
}
```

Already installed via: `npm install nodemailer`
