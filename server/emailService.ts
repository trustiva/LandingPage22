import { MailService } from '@sendgrid/mail';

// Initialize SendGrid service
const mailService = new MailService();

// Set API key if available, otherwise use mock mode for development
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

interface NotificationEmailData {
  userEmail: string;
  userName: string;
  type: 'application_status' | 'payment_confirmation' | 'welcome' | 'visa_update';
  data: any;
  language?: 'en' | 'fa';
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      console.log('SendGrid not configured, email would be sent:', params);
      return true; // Mock success for development
    }

    await mailService.send(params);
    console.log('Email sent successfully to:', params.to);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendNotificationEmail(data: NotificationEmailData): Promise<boolean> {
  const { userEmail, userName, type, data: emailData, language = 'en' } = data;
  
  const emailTemplates = {
    application_status: {
      en: {
        subject: 'Application Status Update - ApplyBoard',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: #2563eb; color: white; padding: 20px; text-align: center;">
              <h1>ApplyBoard</h1>
            </div>
            <div style="padding: 20px;">
              <h2>Hello ${userName},</h2>
              <p>Your application status has been updated:</p>
              <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <strong>Program:</strong> ${emailData.program}<br>
                <strong>Institution:</strong> ${emailData.institution}<br>
                <strong>Status:</strong> <span style="color: #059669;">${emailData.status}</span>
              </div>
              <p>Log in to your dashboard to view more details.</p>
              <a href="${process.env.FRONTEND_URL || 'https://applyboard.replit.app'}" 
                 style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                View Dashboard
              </a>
            </div>
          </div>
        `
      },
      fa: {
        subject: 'به‌روزرسانی وضعیت درخواست - اپلای‌بورد',
        html: `
          <div dir="rtl" style="font-family: 'Vazirmatn', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: #2563eb; color: white; padding: 20px; text-align: center;">
              <h1>اپلای‌بورد</h1>
            </div>
            <div style="padding: 20px;">
              <h2>سلام ${userName}،</h2>
              <p>وضعیت درخواست شما به‌روزرسانی شده:</p>
              <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <strong>برنامه:</strong> ${emailData.program}<br>
                <strong>موسسه:</strong> ${emailData.institution}<br>
                <strong>وضعیت:</strong> <span style="color: #059669;">${emailData.statusFa}</span>
              </div>
              <p>برای مشاهده جزئیات بیشتر وارد داشبورد خود شوید.</p>
              <a href="${process.env.FRONTEND_URL || 'https://applyboard.replit.app'}" 
                 style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                مشاهده داشبورد
              </a>
            </div>
          </div>
        `
      }
    },
    payment_confirmation: {
      en: {
        subject: 'Payment Confirmation - ApplyBoard',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: #059669; color: white; padding: 20px; text-align: center;">
              <h1>Payment Confirmed</h1>
            </div>
            <div style="padding: 20px;">
              <h2>Hello ${userName},</h2>
              <p>Your payment has been successfully processed:</p>
              <div style="background: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #059669;">
                <strong>Amount:</strong> $${emailData.amount} CAD<br>
                <strong>Method:</strong> ${emailData.method}<br>
                <strong>Transaction ID:</strong> ${emailData.transactionId}
                ${emailData.cryptoHash ? `<br><strong>Crypto Hash:</strong> ${emailData.cryptoHash}` : ''}
              </div>
              <p>Your application will proceed to the next stage shortly.</p>
            </div>
          </div>
        `
      },
      fa: {
        subject: 'تأیید پرداخت - اپلای‌بورد',
        html: `
          <div dir="rtl" style="font-family: 'Vazirmatn', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: #059669; color: white; padding: 20px; text-align: center;">
              <h1>پرداخت تأیید شد</h1>
            </div>
            <div style="padding: 20px;">
              <h2>سلام ${userName}،</h2>
              <p>پرداخت شما با موفقیت انجام شده:</p>
              <div style="background: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0; border-right: 4px solid #059669;">
                <strong>مبلغ:</strong> $${emailData.amount} CAD<br>
                <strong>روش:</strong> ${emailData.methodFa}<br>
                <strong>شناسه تراکنش:</strong> ${emailData.transactionId}
                ${emailData.cryptoHash ? `<br><strong>هش ارز دیجیتال:</strong> ${emailData.cryptoHash}` : ''}
              </div>
              <p>درخواست شما به زودی به مرحله بعدی خواهد رفت.</p>
            </div>
          </div>
        `
      }
    },
    welcome: {
      en: {
        subject: 'Welcome to ApplyBoard - Your Journey Begins!',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 30px; text-align: center;">
              <h1 style="margin: 0; font-size: 28px;">Welcome to ApplyBoard!</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">Your study abroad journey starts here</p>
            </div>
            <div style="padding: 30px 20px;">
              <h2 style="color: #1f2937;">Hello ${userName},</h2>
              <p style="color: #374151; line-height: 1.6;">We're excited to have you join thousands of international students who have successfully started their study abroad journey with ApplyBoard.</p>
              
              <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin: 25px 0;">
                <h3 style="color: #1f2937; margin-top: 0;">What's Next?</h3>
                <ul style="color: #374151; line-height: 1.8;">
                  <li>🎓 Search and explore Canadian programs</li>
                  <li>📝 Complete your profile for personalized recommendations</li>
                  <li>💼 Apply to your dream institutions</li>
                  <li>🌟 Access our 360° immigration solutions</li>
                </ul>
              </div>
              
              ${emailData.isIranian ? `
                <div style="background: #fef3c7; padding: 20px; border-radius: 12px; margin: 25px 0; border-left: 4px solid #f59e0b;">
                  <h4 style="color: #92400e; margin-top: 0;">🪙 Special Note for Iranian Students</h4>
                  <p style="color: #92400e; margin-bottom: 0;">We support cryptocurrency payments (Bitcoin, Ethereum, USDT) to help you overcome banking restrictions and successfully pay for your applications.</p>
                </div>
              ` : ''}
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${process.env.FRONTEND_URL || 'https://applyboard.replit.app'}" 
                   style="background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold;">
                  Start Your Journey
                </a>
              </div>
            </div>
          </div>
        `
      },
      fa: {
        subject: 'خوش آمدید به اپلای‌بورد - سفر شما شروع شد!',
        html: `
          <div dir="rtl" style="font-family: 'Vazirmatn', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 30px; text-align: center;">
              <h1 style="margin: 0; font-size: 28px;">خوش آمدید به اپلای‌بورد!</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">سفر تحصیل در خارج از اینجا شروع می‌شود</p>
            </div>
            <div style="padding: 30px 20px;">
              <h2 style="color: #1f2937;">سلام ${userName}،</h2>
              <p style="color: #374151; line-height: 1.8;">ما خوشحالیم که شما به هزاران دانشجوی بین‌المللی که با موفقیت سفر تحصیل در خارج خود را با اپلای‌بورد آغاز کرده‌اند، ملحق شده‌اید.</p>
              
              <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin: 25px 0;">
                <h3 style="color: #1f2937; margin-top: 0;">مرحله بعدی چیست؟</h3>
                <ul style="color: #374151; line-height: 1.8;">
                  <li>🎓 جستجو و کاوش برنامه‌های کانادایی</li>
                  <li>📝 تکمیل پروفایل برای توصیه‌های شخصی‌سازی شده</li>
                  <li>💼 درخواست به موسسات رویایی خود</li>
                  <li>🌟 دسترسی به راه‌حل‌های ۳۶۰ درجه مهاجرت ما</li>
                </ul>
              </div>
              
              <div style="background: #fef3c7; padding: 20px; border-radius: 12px; margin: 25px 0; border-right: 4px solid #f59e0b;">
                <h4 style="color: #92400e; margin-top: 0;">🪙 نکته ویژه برای دانشجویان ایرانی</h4>
                <p style="color: #92400e; margin-bottom: 0;">ما از پرداخت‌های ارز دیجیتال (بیت‌کوین، اتریوم، تتر) پشتیبانی می‌کنیم تا به شما کمک کنیم محدودیت‌های بانکی را دور بزنید و با موفقیت هزینه درخواست‌هایتان را پرداخت کنید.</p>
              </div>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${process.env.FRONTEND_URL || 'https://applyboard.replit.app'}" 
                   style="background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold;">
                  سفر خود را شروع کنید
                </a>
              </div>
            </div>
          </div>
        `
      }
    }
  };

  const template = emailTemplates[type]?.[language];
  if (!template) {
    console.error('Email template not found:', type, language);
    return false;
  }

  return await sendEmail({
    to: userEmail,
    from: process.env.FROM_EMAIL || 'noreply@applyboard.com',
    subject: template.subject,
    html: template.html,
  });
}

// Specialized functions for common email types
export async function sendApplicationStatusEmail(
  userEmail: string, 
  userName: string, 
  applicationData: any, 
  language: 'en' | 'fa' = 'en'
) {
  return await sendNotificationEmail({
    userEmail,
    userName,
    type: 'application_status',
    data: applicationData,
    language,
  });
}

export async function sendPaymentConfirmationEmail(
  userEmail: string,
  userName: string,
  paymentData: any,
  language: 'en' | 'fa' = 'en'
) {
  return await sendNotificationEmail({
    userEmail,
    userName,
    type: 'payment_confirmation',
    data: paymentData,
    language,
  });
}

export async function sendWelcomeEmail(
  userEmail: string,
  userName: string,
  userData: { isIranian?: boolean } = {},
  language: 'en' | 'fa' = 'en'
) {
  return await sendNotificationEmail({
    userEmail,
    userName,
    type: 'welcome',
    data: userData,
    language,
  });
}