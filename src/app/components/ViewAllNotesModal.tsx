import { X, Trash2, Calendar as CalendarIcon, Briefcase, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format, parseISO } from 'date-fns';
import { Note, DateRange } from '../types/calendar';
import { NoteItem } from './NoteItem';

interface ViewAllNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: Note[];
  selectedDate: Date | null;
  selectedRange: DateRange | null;
  onEdit: (id: string, note: Partial<Note>) => void;
  onDelete: (id: string) => void;
  viewingNote: Note | null;
  onViewNote: (note: Note | null) => void;
}

export function ViewAllNotesModal({
  isOpen,
  onClose,
  notes,
  selectedDate,
  selectedRange,
  onEdit,
  onDelete,
  viewingNote,
  onViewNote,
}: ViewAllNotesModalProps) {
  const handleClose = () => {
    onViewNote(null);
    onClose();
  };

  return (
    <>
      {/* View All Notes Modal */}
      <AnimatePresence>
        {isOpen && !viewingNote && (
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
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      All Tasks
                    </h2>
                    {selectedRange ? (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {format(parseISO(selectedRange.start), 'MMM dd')} - {format(parseISO(selectedRange.end), 'MMM dd, yyyy')} • {notes.length} {notes.length === 1 ? 'task' : 'tasks'}
                      </p>
                    ) : selectedDate ? (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {format(selectedDate, 'MMMM dd, yyyy')}
                      </p>
                    ) : null}
                  </div>
                  <button
                    onClick={handleClose}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>

                {/* Notes List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-3">
                  {notes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center py-12">
                      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                        <Trash2 className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500 dark:text-gray-400 font-medium">
                        No tasks found
                      </p>
                    </div>
                  ) : (
                    <AnimatePresence mode="popLayout">
                      {notes.map((note) => (
                        <NoteItem
                          key={note.id}
                          note={note}
                          onEdit={onEdit}
                          onDelete={onDelete}
                          onViewNote={onViewNote}
                        />
                      ))}
                    </AnimatePresence>
                  )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={handleClose}
                    className="w-full py-3 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-xl font-semibold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Individual Note View Modal */}
      <AnimatePresence>
        {viewingNote && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
              onClick={() => onViewNote(null)}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      Task Details
                    </h2>
                    {viewingNote.tag && (
                      <span className={`inline-flex items-center gap-1 mt-2 px-3 py-1 rounded-lg text-xs font-medium ${
                        viewingNote.tag === 'work'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                          : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                      }`}>
                        {viewingNote.tag === 'work' ? <Briefcase className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                        {viewingNote.tag}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onViewNote(null)}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  {/* Title */}
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                      Title
                    </label>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {viewingNote.title || viewingNote.text || 'Untitled'}
                    </h3>
                  </div>

                  {/* Description */}
                  {viewingNote.description && (
                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                        Description
                      </label>
                      <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
                        <p className="text-gray-900 dark:text-gray-100 whitespace-pre-wrap">
                          {viewingNote.description}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Date Info */}
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                      Date
                    </label>
                    <div className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                      <CalendarIcon className="w-4 h-4" />
                      {selectedRange ? (
                        <span>{format(selectedRange.start, 'MMM dd')} - {format(selectedRange.end, 'MMM dd, yyyy')}</span>
                      ) : selectedDate ? (
                        <span>{format(selectedDate, 'MMMM dd, yyyy')}</span>
                      ) : null}
                    </div>
                  </div>

                  {/* Created At */}
                  {viewingNote.createdAt && (
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
                        Created
                      </label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {format(new Date(viewingNote.createdAt), 'MMMM dd, yyyy • h:mm a')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => onViewNote(null)}
                    className="w-full py-3 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-xl font-semibold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}