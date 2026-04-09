import { Plus, Calendar, Eye } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { Note, DateRange } from '../types/calendar';
import { NoteItem } from './NoteItem';
import { motion, AnimatePresence } from 'motion/react';

interface NotesPanelProps {
  selectedDate: Date | null;
  selectedRange: DateRange | null;
  notes: Note[];
  onAddTask: () => void;
  onViewAll: () => void;
  onEdit: (id: string, updates: Partial<Note>) => void;
  onDelete: (id: string) => void;
  onViewNote: (note: Note) => void;
}

export function NotesPanel({
  selectedDate,
  selectedRange,
  notes,
  onAddTask,
  onViewAll,
  onEdit,
  onDelete,
  onViewNote,
}: NotesPanelProps) {
  const hasSelection = selectedDate || selectedRange;
  const displayNotes = notes.slice(0, 3); // Show only first 3 notes
  const hasMoreNotes = notes.length > 3;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-6 h-full flex flex-col sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-900 dark:text-gray-100">
          <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          Tasks
        </h2>
        {notes.length > 0 && (
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold">
            {notes.length}
          </span>
        )}
      </div>

      {hasSelection ? (
        <>
          {/* Date Display */}
          <div className="mb-6 p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-900 rounded-xl border border-blue-200 dark:border-gray-700">
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1 uppercase tracking-wide">
              {selectedRange ? 'Date Range' : 'Selected Date'}
            </p>
            {selectedRange ? (
              <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
                {format(parseISO(selectedRange.start), 'MMM dd')} - {format(parseISO(selectedRange.end), 'MMM dd, yyyy')}
              </p>
            ) : selectedDate ? (
              <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
                {format(selectedDate, 'EEEE, MMM dd, yyyy')}
              </p>
            ) : null}
          </div>

          {/* Add Task Button */}
          <button
            onClick={onAddTask}
            className="w-full mb-6 py-3.5 px-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus className="w-5 h-5" />
            Add Task
          </button>

          {/* Notes List */}
          <div className="flex-1 overflow-y-auto mb-4">
            <AnimatePresence mode="popLayout">
              {displayNotes.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center py-12 text-gray-400 dark:text-gray-500"
                >
                  <Calendar className="w-16 h-16 mx-auto mb-3 opacity-30" />
                  <p className="font-medium mb-1">No tasks yet</p>
                  <p className="text-sm">Click "Add Task" to get started</p>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  {displayNotes.map((note) => (
                    <NoteItem
                      key={note.id}
                      note={note}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onViewNote={onViewNote}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* View All Button */}
          {hasMoreNotes && (
            <button
              onClick={onViewAll}
              className="w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <Eye className="w-5 h-5" />
              View All ({notes.length} tasks)
            </button>
          )}
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center text-center">
          <div className="text-gray-400 dark:text-gray-500">
            <Calendar className="w-20 h-20 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-semibold mb-2 text-gray-600 dark:text-gray-400">
              Select a date
            </p>
            <p className="text-sm">
              Click on a date or select a range<br />to manage your tasks
            </p>
          </div>
        </div>
      )}
    </div>
  );
}