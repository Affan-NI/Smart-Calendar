import { useState } from 'react';
import { Edit2, Trash2, Briefcase, User, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Note } from '../types/calendar';

interface NoteItemProps {
  note: Note;
  onEdit: (id: string, note: Partial<Note>) => void;
  onDelete: (id: string) => void;
  onViewNote: (note: Note) => void;
}

export function NoteItem({ note, onEdit, onDelete, onViewNote }: NoteItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title || note.text || '');
  const [description, setDescription] = useState(note.description || '');

  const handleSave = () => {
    onEdit(note.id, { title, description });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(note.title || note.text || '');
    setDescription(note.description || '');
    setIsEditing(false);
  };

  // Truncate text for preview
  const displayTitle = note.title || note.text || 'Untitled';
  const displayDescription = note.description || '';
  const truncatedDesc = displayDescription.length > 60 
    ? displayDescription.substring(0, 60) + '...' 
    : displayDescription;

  if (isEditing) {
    return (
      <motion.div
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-300 dark:border-blue-700"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 mb-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Title"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3 py-2 mb-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
          placeholder="Description"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Save
          </button>
          <button
            onClick={handleCancel}
            className="flex-1 py-2 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-lg text-sm font-medium transition-colors"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="group p-4 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 transition-all duration-200"
    >
      {/* Header with Title and Tag */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm line-clamp-1">
            {displayTitle}
          </h4>
          {note.tag && (
            <span className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-md text-xs font-medium ${
              note.tag === 'work'
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
            }`}>
              {note.tag === 'work' ? <Briefcase className="w-3 h-3" /> : <User className="w-3 h-3" />}
              {note.tag}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(true)}
            className="p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
            aria-label="Edit note"
          >
            <Edit2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
            aria-label="Delete note"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
          </button>
          <button
            onClick={() => onViewNote(note)}
            className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-900/30 rounded-lg transition-colors"
            aria-label="View note"
          >
            <Eye className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Description Preview */}
      {truncatedDesc && (
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {truncatedDesc}
        </p>
      )}
    </motion.div>
  );
}