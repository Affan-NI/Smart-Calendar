import { format } from 'date-fns';
import { motion } from 'motion/react';
import { cn } from './ui/utils';

interface DayCellProps {
  date: Date;
  isToday: boolean;
  isInCurrentMonth: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  isWeekend: boolean;
  hasNotes: boolean;
  onClick: (date: Date) => void;
  isSelected: boolean;
}

export function DayCell({
  date,
  isToday,
  isInCurrentMonth,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isWeekend,
  hasNotes,
  onClick,
  isSelected,
}: DayCellProps) {
  const dayNumber = format(date, 'd');

  return (
    <motion.button
      onClick={() => onClick(date)}
      className={cn(
        'relative aspect-square rounded-xl transition-all duration-200',
        'flex flex-col items-center justify-center text-base md:text-lg font-medium',
        'hover:scale-105 active:scale-95',
        'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
        'dark:focus:ring-offset-gray-900',
        
        // Current month styling with weekend colors
        isInCurrentMonth
          ? isWeekend
            ? 'text-sky-500 dark:text-sky-400'
            : 'text-gray-900 dark:text-gray-100'
          : 'text-gray-300 dark:text-gray-700',
        
        // Range styling with color-coded highlights (only from dropdown)
        isRangeStart && 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/30',
        isRangeEnd && 'bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/30',
        isInRange && !isRangeStart && !isRangeEnd && 'bg-red-100 dark:bg-red-900/30 border-2 border-red-200 dark:border-red-800',
        
        // Single date selection (from calendar click)
        isSelected && !isRangeStart && !isRangeEnd && 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30',
        
        // Today styling (if not in range or selected)
        isToday && !isInRange && !isSelected && 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-950',
        
        // Hover effect
        !isRangeStart && !isRangeEnd && !isSelected && 'hover:bg-gray-100 dark:hover:bg-gray-800'
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={format(date, 'MMMM d, yyyy')}
      aria-pressed={isRangeStart || isRangeEnd || isSelected}
    >
      <span className={cn(
        'font-semibold',
        (isRangeStart || isRangeEnd || isSelected) && 'text-white'
      )}>
        {dayNumber}
      </span>
      
      {/* Note indicator - DOT */}
      {hasNotes && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={cn(
            'absolute bottom-1.5 w-2 h-2 rounded-full',
            isRangeStart || isRangeEnd || isSelected
              ? 'bg-white'
              : 'bg-blue-500 dark:bg-blue-400'
          )}
        />
      )}
      
      {/* Today indicator */}
      {isToday && !isInRange && !isSelected && (
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500" />
      )}
    </motion.button>
  );
}