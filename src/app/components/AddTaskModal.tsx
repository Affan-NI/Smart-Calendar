import { useState } from 'react';
import { X, Calendar, Briefcase, User, Bell, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format, parseISO } from 'date-fns';
import { Note, DateRange } from '../types/calendar';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (note: Omit<Note, 'id' | 'createdAt'>) => void;
  selectedDate: Date | null;
  selectedRange: DateRange | null;
}

export function AddTaskModal({
  isOpen,
  onClose,
  onAdd,
  selectedDate,
  selectedRange,
}: AddTaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tag, setTag] = useState<'work' | 'personal' | undefined>(undefined);
  const [reminderDate, setReminderDate] = useState('');
  const [reminderTime, setReminderTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim(),
      tag,
      reminderDate: reminderDate || undefined,
      reminderTime: reminderTime || undefined,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setTag(undefined);
    setReminderDate('');
    setReminderTime('');
    onClose();
  };

  const handleClose = () => {
    setTitle('');
    setDescription('');
    setTag(undefined);
    setReminderDate('');
    setReminderTime('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 flex-shrink-0">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Add New Task
                  </h2>
                  {selectedDate && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {format(selectedDate, 'MMMM dd, yyyy')}
                    </p>
                  )}
                  {selectedRange && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {format(parseISO(selectedRange.start), 'MMM dd')} - {format(parseISO(selectedRange.end), 'MMM dd, yyyy')}
                    </p>
                  )}
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              {/* Form - Scrollable Content */}
              <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
                <div className="p-6 space-y-5 overflow-y-auto flex-1">
                  {/* Title */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="Enter task title"
                      maxLength={100}
                      required
                    />
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {title.length}/100 characters
                    </p>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
                      placeholder="Enter task description"
                      rows={4}
                      maxLength={500}
                    />
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {description.length}/500 characters
                    </p>
                  </div>

                  {/* Tag Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                      Tag (Optional)
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setTag(tag === 'work' ? undefined : 'work')}
                        className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 font-medium ${
                          tag === 'work'
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-lg shadow-blue-500/20'
                            : 'border-gray-300 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        <Briefcase className="w-5 h-5" />
                        Work
                      </button>
                      <button
                        type="button"
                        onClick={() => setTag(tag === 'personal' ? undefined : 'personal')}
                        className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 font-medium ${
                          tag === 'personal'
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 shadow-lg shadow-purple-500/20'
                            : 'border-gray-300 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        <User className="w-5 h-5" />
                        Personal
                      </button>
                    </div>
                  </div>

                  {/* Reminder - Only for single date tasks */}
                  {selectedDate && !selectedRange && (
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Bell className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Email Reminder (Optional)
                        </label>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                        Set when you want to receive an email reminder for this task
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                            Reminder Date
                          </label>
                          <input
                            type="date"
                            value={reminderDate}
                            onChange={(e) => setReminderDate(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                            Reminder Time
                          </label>
                          <input
                            type="time"
                            value={reminderTime}
                            onChange={(e) => setReminderTime(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                          />
                        </div>
                      </div>
                      {reminderDate && reminderTime && (
                        <p className="mt-2 text-xs text-purple-600 dark:text-purple-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Reminder will be sent on {new Date(`${reminderDate}T${reminderTime}`).toLocaleString()}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Buttons - Sticky Footer */}
                <div className="flex gap-3 p-6 pt-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex-shrink-0">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 py-3 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-xl font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!title.trim()}
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 disabled:shadow-none transition-all duration-200 disabled:cursor-not-allowed"
                  >
                    Add Task
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}