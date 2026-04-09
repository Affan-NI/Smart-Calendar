import React from 'react';
import { format, parseISO } from 'date-fns';
import { Calendar, Check, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DateRange } from '../types/calendar';

interface RangeSelectorProps {
  startDate: Date | null;
  endDate: Date | null;
  onStartDateChange: (date: Date | null) => void;
  onEndDateChange: (date: Date | null) => void;
  availableDates: Date[];
  onConfirm: () => void;
  onClearTemp: () => void;
  ranges: DateRange[];
  selectedRangeId: string | null;
  onRangeClick: (rangeId: string) => void;
  onRangeDelete: (rangeId: string) => void;
}

export function RangeSelector({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  availableDates,
  onConfirm,
  onClearTemp,
  ranges,
  selectedRangeId,
  onRangeClick,
  onRangeDelete,
}: RangeSelectorProps) {
  const handleOk = () => {
    if (startDate && endDate) {
      onConfirm();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Date Range Selector
        </h3>
      </div>

      {/* Confirmed Ranges List */}
      <AnimatePresence>
        {ranges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 space-y-2"
          >
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">
              Saved Ranges ({ranges.length})
            </p>
            {ranges.map((range) => (
              <motion.div
                key={range.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedRangeId === range.id
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 border-blue-400 dark:border-blue-600 shadow-md'
                    : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => onRangeClick(range.id)}
                    className="flex-1 text-left"
                  >
                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {range.label}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {selectedRangeId === range.id ? 'Selected - Click to view/add notes' : 'Click to select'}
                    </p>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRangeDelete(range.id);
                    }}
                    className="ml-3 p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    aria-label="Delete range"
                  >
                    <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Divider */}
      {ranges.length > 0 && (
        <div className="mb-4 border-t border-gray-200 dark:border-gray-700 pt-4">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
            Add New Range
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Start Date Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Start Date
          </label>
          <select
            value={startDate ? format(startDate, 'yyyy-MM-dd') : ''}
            onChange={(e) => {
              const value = e.target.value;
              onStartDateChange(value ? new Date(value) : null);
            }}
            className="w-full px-4 py-3 bg-white dark:bg-gray-900 border-2 border-orange-300 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-500 rounded-xl text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-colors cursor-pointer"
          >
            <option value="">Select start date</option>
            {availableDates.map((date) => (
              <option key={date.toISOString()} value={format(date, 'yyyy-MM-dd')}>
                {format(date, 'MMM dd, yyyy')}
              </option>
            ))}
          </select>
        </div>

        {/* End Date Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            End Date
          </label>
          <select
            value={endDate ? format(endDate, 'yyyy-MM-dd') : ''}
            onChange={(e) => {
              const value = e.target.value;
              onEndDateChange(value ? new Date(value) : null);
            }}
            className="w-full px-4 py-3 bg-white dark:bg-gray-900 border-2 border-green-300 dark:border-green-700 focus:border-green-500 dark:focus:border-green-500 rounded-xl text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-colors cursor-pointer"
            disabled={!startDate}
          >
            <option value="">Select end date</option>
            {availableDates.map((date) => (
              <option key={date.toISOString()} value={format(date, 'yyyy-MM-dd')}>
                {format(date, 'MMM dd, yyyy')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* OK and Clear Buttons */}
      <AnimatePresence>
        {(startDate || endDate) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 flex gap-2"
          >
            {startDate && endDate && (
              <button
                onClick={handleOk}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                OK - Confirm Range
              </button>
            )}
            <button
              onClick={onClearTemp}
              className="py-3 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      {(startDate || endDate) && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-500" />
              <span className="text-gray-600 dark:text-gray-400">Start Date</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-500" />
              <span className="text-gray-600 dark:text-gray-400">End Date</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-200 dark:bg-red-900/30" />
              <span className="text-gray-600 dark:text-gray-400">In Between</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
