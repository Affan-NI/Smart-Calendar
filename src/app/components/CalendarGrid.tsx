import { format, getDay } from 'date-fns';
import { motion } from 'motion/react';
import { DayCell } from './DayCell';

interface CalendarGridProps {
  days: Date[];
  onDayClick: (date: Date) => void;
  isDayToday: (date: Date) => boolean;
  isDayInCurrentMonth: (date: Date) => boolean;
  isDayRangeStart: (date: Date) => boolean;
  isDayRangeEnd: (date: Date) => boolean;
  isDayInRange: (date: Date) => boolean;
  hasNotes: (date: Date) => boolean;
  selectedDate: Date | null;
}

const WEEKDAYS = [
  { name: 'MON', isWeekend: false },
  { name: 'TUE', isWeekend: false },
  { name: 'WED', isWeekend: false },
  { name: 'THU', isWeekend: false },
  { name: 'FRI', isWeekend: false },
  { name: 'SAT', isWeekend: true },
  { name: 'SUN', isWeekend: true },
];

export function CalendarGrid({
  days,
  onDayClick,
  isDayToday,
  isDayInCurrentMonth,
  isDayRangeStart,
  isDayRangeEnd,
  isDayInRange,
  hasNotes,
  selectedDate,
}: CalendarGridProps) {
  // Check if a day is weekend (0 = Sunday, 6 = Saturday)
  const isWeekend = (date: Date): boolean => {
    const day = getDay(date);
    return day === 0 || day === 6;
  };

  return (
    <div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-3">
        {WEEKDAYS.map((day) => (
          <div
            key={day.name}
            className={`text-center text-xs font-semibold py-2 ${
              day.isWeekend
                ? 'text-sky-500 dark:text-sky-400'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            {day.name}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <motion.div
        key={format(days[15], 'yyyy-MM')} // Key by month for animation
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-7 gap-1"
      >
        {days.map((day) => (
          <DayCell
            key={day.toISOString()}
            date={day}
            isToday={isDayToday(day)}
            isInCurrentMonth={isDayInCurrentMonth(day)}
            isRangeStart={isDayRangeStart(day)}
            isRangeEnd={isDayRangeEnd(day)}
            isInRange={isDayInRange(day)}
            isWeekend={isWeekend(day)}
            hasNotes={hasNotes(day)}
            onClick={onDayClick}
            isSelected={selectedDate ? day.toISOString() === selectedDate.toISOString() : false}
          />
        ))}
      </motion.div>
    </div>
  );
}