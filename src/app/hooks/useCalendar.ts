import { useState, useMemo } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isToday,
  isBefore,
  isAfter,
  isWithinInterval,
  setMonth,
  setYear,
} from 'date-fns';

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export function useCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedRange, setSelectedRange] = useState<DateRange>({ start: null, end: null });

  
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); 
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    return eachDayOfInterval({ start: startDate, end: endDate });
  }, [currentMonth]);

  
  const goToPreviousMonth = () => {
    setCurrentMonth(prev => subMonths(prev, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(prev => addMonths(prev, 1));
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
  };

  
  const handleMonthChange = (month: number) => {
    setCurrentMonth(prev => setMonth(prev, month));
  };

  const handleYearChange = (year: number) => {
    setCurrentMonth(prev => setYear(prev, year));
  };

  
  const handleDateClick = (date: Date) => {
    
    setSelectedRange({ start: date, end: null });
  };

  
  const clearSelection = () => {
    setSelectedRange({ start: null, end: null });
  };

  
  const isDayInRange = (date: Date): boolean => {
    if (!selectedRange.start) return false;
    if (!selectedRange.end) return isSameDay(date, selectedRange.start);
    
    return isWithinInterval(date, {
      start: selectedRange.start,
      end: selectedRange.end,
    });
  };

  const isDayRangeStart = (date: Date): boolean => {
    return selectedRange.start ? isSameDay(date, selectedRange.start) : false;
  };

  const isDayRangeEnd = (date: Date): boolean => {
    return selectedRange.end ? isSameDay(date, selectedRange.end) : false;
  };

  const isDayToday = (date: Date): boolean => {
    return isToday(date);
  };

  const isDayInCurrentMonth = (date: Date): boolean => {
    return isSameMonth(date, currentMonth);
  };

  return {
    currentMonth,
    calendarDays,
    selectedRange,
    goToPreviousMonth,
    goToNextMonth,
    goToToday,
    handleMonthChange,
    handleYearChange,
    handleDateClick,
    clearSelection,
    isDayInRange,
    isDayRangeStart,
    isDayRangeEnd,
    isDayToday,
    isDayInCurrentMonth,
  };
}