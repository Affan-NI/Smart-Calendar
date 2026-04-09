import { AlertCircle, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface EmailSetupNoticeProps {
  isConfigured: boolean;
}

export function EmailSetupNotice({ isConfigured }: EmailSetupNoticeProps) {
  const [isDismissed, setIsDismissed] = useState(() => {
    return localStorage.getItem('emailjs-notice-dismissed') === 'true';
  });

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('emailjs-notice-dismissed', 'true');
  };

  // Don't show if configured or dismissed
  if (isConfigured || isDismissed) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="mb-6"
      >
        <div className="bg-amber-50 dark:bg-amber-900/20 border-2 border-amber-300 dark:border-amber-700 rounded-xl p-4 relative">
          <button
            onClick={handleDismiss}
            className="absolute top-3 right-3 p-1 hover:bg-amber-200 dark:hover:bg-amber-800 rounded-lg transition-colors"
            aria-label="Dismiss notice"
          >
            <X className="w-4 h-4 text-amber-700 dark:text-amber-400" />
          </button>

          <div className="flex items-start gap-3 pr-8">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900 dark:text-amber-200 mb-1">
                Email Reminders Not Configured
              </h3>
              <p className="text-sm text-amber-800 dark:text-amber-300 mb-2">
                Task reminders with email notifications are available but need EmailJS setup.
              </p>
              <details className="text-xs text-amber-700 dark:text-amber-400">
                <summary className="cursor-pointer hover:underline font-medium mb-1">
                  How to enable email reminders
                </summary>
                <ol className="list-decimal list-inside space-y-1 mt-2 ml-2">
                  <li>Create free account at <a href="https://emailjs.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-900 dark:hover:text-amber-200">emailjs.com</a></li>
                  <li>Set up your email service (Gmail, Outlook, etc.)</li>
                  <li>Create an email template with task variables</li>
                  <li>Update credentials in <code className="bg-amber-200 dark:bg-amber-800 px-1 py-0.5 rounded">/src/app/services/emailService.ts</code></li>
                </ol>
                <p className="mt-2 italic">
                  Until configured, you can still add reminder dates/times to tasks - they just won't send emails.
                </p>
              </details>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
