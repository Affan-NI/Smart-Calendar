import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Check if EmailJS is configured
const isConfigured = () => {
  return (
    EMAILJS_SERVICE_ID.trim() !== '' &&
    EMAILJS_TEMPLATE_ID.trim() !== '' &&
    EMAILJS_PUBLIC_KEY.trim() !== ''
  );
};

interface EmailParams {
  to_email: string;
  task_title: string;
  task_description: string;
  task_date: string;
  reminder_time: string;
}

export const initEmailJS = () => {
  if (!isConfigured()) {
    console.warn(
      '⚠️ EmailJS is not configured. Email reminders will not be sent.\n' +
      'To enable email reminders:\n' +
      '1. Create an account at https://emailjs.com\n' +
      '2. Set up your email service\n' +
      '3. Create an email template\n' +
      '4. Update credentials in /src/app/services/emailService.ts'
    );
    return;
  }

  try {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    console.log('✅ EmailJS initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize EmailJS:', error);
  }
};


export const sendReminderEmail = async (params: EmailParams): Promise<boolean> => {
  if (!isConfigured()) {
    console.warn('⚠️ EmailJS not configured - email not sent');
    console.log('📧 Would have sent email to:', params.to_email);
    console.log('📝 Task:', params.task_title);
    console.log('📅 Date:', params.task_date);
    console.log('⏰ Time:', params.reminder_time);
    return false;
  }

  try {
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: params.to_email,
        task_title: params.task_title,
        task_description: params.task_description,
        task_date: params.task_date,
        reminder_time: params.reminder_time,
        subject: 'Task Reminder',
      }
    );

    console.log('✅ Email sent successfully:', response);
    return true;
  } catch (error: any) {
    console.error('❌ Failed to send email:', error);
    
    // error messages
    if (error.status === 400) {
      console.error(
        '⚠️ EmailJS Configuration Error:\n' +
        'Please check your credentials in /src/app/services/emailService.ts\n' +
        'Visit https://dashboard.emailjs.com/admin to get your keys'
      );
    } else if (error.status === 412) {
      console.error('⚠️ EmailJS Template Error: Check your template variables');
    }
    
    return false;
  }
};

/**
 * Schedule an email to be sent at a specific date and time
 * @returns timeout ID that can be used to cancel the scheduled email
 */
export const scheduleReminderEmail = (
  reminderDateTime: Date,
  params: EmailParams
): number | null => {
  const now = new Date();
  const delay = reminderDateTime.getTime() - now.getTime();

  if (delay <= 0) {
    console.warn('⚠️ Reminder time is in the past, email not scheduled');
    console.log('Reminder was for:', reminderDateTime.toLocaleString());
    return null;
  }

  const delayMinutes = Math.round(delay / 1000 / 60);
  const delayHours = Math.round(delayMinutes / 60);
  
  if (!isConfigured()) {
    console.log('📅 Email reminder would be scheduled for:', reminderDateTime.toLocaleString());
    console.log(`⏰ Delay: ${delayMinutes} minutes (${delayHours} hours)`);
    console.log('📧 Recipient:', params.to_email);
    console.log('📝 Task:', params.task_title);
    console.log('⚠️ EmailJS not configured - reminder not scheduled');
    return null;
  }

  console.log('📅 Email scheduled for:', reminderDateTime.toLocaleString());
  console.log(`⏰ Delay: ${delayMinutes} minutes (${delayHours} hours)`);
  console.log('📧 Will be sent to:', params.to_email);

  const timeoutId = window.setTimeout(() => {
    console.log('📧 Sending scheduled email...');
    sendReminderEmail(params).then((success) => {
      if (success) {
        console.log('✅ Scheduled email sent successfully');
        
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('Email Reminder Sent', {
            body: `Reminder for: ${params.task_title}`,
            icon: '📧',
          });
        }
      } else {
        console.warn('⚠️ Scheduled email failed to send');
      }
    });
  }, delay);

  return timeoutId;
};


export const cancelScheduledEmail = (timeoutId: number) => {
  window.clearTimeout(timeoutId);
  console.log('🚫 Scheduled email cancelled (timeout ID:', timeoutId, ')');
};


export const rescheduleEmail = (
  oldTimeoutId: number | undefined,
  reminderDateTime: Date,
  params: EmailParams
): number | null => {
  
  if (oldTimeoutId) {
    cancelScheduledEmail(oldTimeoutId);
    console.log('🔄 Rescheduling email...');
  }

 
  return scheduleReminderEmail(reminderDateTime, params);
};


export const isEmailJSConfigured = (): boolean => {
  return isConfigured();
};


export const getConfigStatusMessage = (): string => {
  if (isConfigured()) {
    return '✅ EmailJS is configured and ready';
  }
  return (
    '⚠️ EmailJS is not configured\n\n' +
    'To enable email reminders:\n' +
    '1. Create account at https://emailjs.com\n' +
    '2. Set up email service (Gmail, Outlook, etc.)\n' +
    '3. Create email template\n' +
    '4. Update credentials in:\n' +
    '   /src/app/services/emailService.ts\n\n' +
    'Until configured, reminders will be logged to console only.'
  );
};