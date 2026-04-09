import { useState, useMemo, useEffect } from 'react';
import { format } from 'date-fns';
import { useCalendar } from '../hooks/useCalendar';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { Header } from '../components/Header';
import { RangeSelector } from '../components/RangeSelector';
import { HeroSection } from '../components/HeroSection';
import { CalendarGrid } from '../components/CalendarGrid';
import { NotesPanel } from '../components/NotesPanel';
import { AddTaskModal } from '../components/AddTaskModal';
import { ViewAllNotesModal } from '../components/ViewAllNotesModal';
import { CalendarData, DateRange, Note, Theme, UserProfile } from '../types/calendar';
import { motion, AnimatePresence } from 'motion/react';
import { initEmailJS, scheduleReminderEmail, rescheduleEmail, isEmailJSConfigured } from '../services/emailService';
import { EmailSetupNotice } from '../components/EmailSetupNotice';

export function MainCalendarPage() {
  const {
    currentMonth,
    calendarDays,
    selectedRange,
    goToPreviousMonth,
    goToNextMonth,
    goToToday,
    handleMonthChange,
    handleYearChange,
    handleDateClick,
    isDayToday,
    isDayInCurrentMonth,
  } = useCalendar();

  const [calendarData, setCalendarData] = useLocalStorage<CalendarData>('calendar-data-v2', {
    singleNotes: {},
    rangeNotes: {},
    ranges: [],
  });

  const [theme, setTheme] = useLocalStorage<Theme>('calendar-theme', 'light');
  const [tempRangeStart, setTempRangeStart] = useState<Date | null>(null);
  const [tempRangeEnd, setTempRangeEnd] = useState<Date | null>(null);
  const [selectedRangeId, setSelectedRangeId] = useState<string | null>(null);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [isViewAllModalOpen, setIsViewAllModalOpen] = useState(false);
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [monthChangeDirection, setMonthChangeDirection] = useState<'left' | 'right'>('right');

  useKeyboardNavigation({
    onPreviousMonth: () => {
      setMonthChangeDirection('left');
      goToPreviousMonth();
    },
    onNextMonth: () => {
      setMonthChangeDirection('right');
      goToNextMonth();
    },
    onToday: goToToday,
  });

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handlePreviousMonth = () => {
    setMonthChangeDirection('left');
    goToPreviousMonth();
  };

  const handleNextMonth = () => {
    setMonthChangeDirection('right');
    goToNextMonth();
  };

  const handleMonthChangeWithDirection = (month: number) => {
    const currentMonthNum = currentMonth.getMonth();
    setMonthChangeDirection(month > currentMonthNum ? 'right' : 'left');
    handleMonthChange(month);
  };

  const handleYearChangeWithDirection = (year: number) => {
    const currentYearNum = currentMonth.getFullYear();
    setMonthChangeDirection(year > currentYearNum ? 'right' : 'left');
    handleYearChange(year);
  };

  const [profile] = useLocalStorage<UserProfile>('user-profile', {
    email: 'oppof9prodbd786@gmail.com',
    mobile: '+1 (555) 123-4567',
    name: 'Affan',
  });

  useEffect(() => {
    initEmailJS();
  }, []);

  const selectedDate = selectedRange.start && !selectedRange.end ? selectedRange.start : null;

  const availableDates = useMemo(() => calendarDays, [calendarDays]);

  const currentNotes = useMemo(() => {
    if (selectedRangeId) {
      return calendarData.rangeNotes[selectedRangeId] || [];
    } else if (selectedDate) {
      const dateKey = format(selectedDate, 'yyyy-MM-dd');
      return calendarData.singleNotes[dateKey] || [];
    }
    return [];
  }, [selectedDate, selectedRangeId, calendarData]);

  const hasNotes = (date: Date): boolean => {
    const dateKey = format(date, 'yyyy-MM-dd');
    const hasDirectNotes = (calendarData.singleNotes[dateKey]?.length || 0) > 0;
    return hasDirectNotes;
  };

  const handleAddNote = (note: Omit<Note, 'id' | 'createdAt'>) => {
    const newNote: Note = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...note,
      createdAt: new Date().toISOString(),
    };

    let timeoutId: number | undefined;
    if (selectedDate && note.reminderDate && note.reminderTime) {
      const reminderDateTime = new Date(`${note.reminderDate}T${note.reminderTime}`);
      const taskDateFormatted = format(selectedDate, 'MMMM dd, yyyy');
      
      timeoutId = scheduleReminderEmail(reminderDateTime, {
        to_email: profile.email,
        task_title: note.title || 'Untitled Task',
        task_description: note.description || 'No description provided',
        task_date: taskDateFormatted,
        reminder_time: note.reminderTime,
      }) || undefined;

      if (timeoutId) {
        newNote.timeoutId = timeoutId;
      }
    }

    if (selectedRangeId) {
      setCalendarData(prev => ({
        ...prev,
        rangeNotes: {
          ...prev.rangeNotes,
          [selectedRangeId]: [...(prev.rangeNotes[selectedRangeId] || []), newNote],
        },
      }));
    } else if (selectedDate) {
      const dateKey = format(selectedDate, 'yyyy-MM-dd');
      setCalendarData(prev => ({
        ...prev,
        singleNotes: {
          ...prev.singleNotes,
          [dateKey]: [...(prev.singleNotes[dateKey] || []), newNote],
        },
      }));
    }
  };

  const handleEditNote = (id: string, updates: Partial<Note>) => {
    if (selectedRangeId) {
      setCalendarData(prev => ({
        ...prev,
        rangeNotes: {
          ...prev.rangeNotes,
          [selectedRangeId]: prev.rangeNotes[selectedRangeId]?.map(note =>
            note.id === id ? { ...note, ...updates } : note
          ) || [],
        },
      }));
    } else if (selectedDate) {
      const dateKey = format(selectedDate, 'yyyy-MM-dd');
      setCalendarData(prev => ({
        ...prev,
        singleNotes: {
          ...prev.singleNotes,
          [dateKey]: prev.singleNotes[dateKey]?.map(note =>
            note.id === id ? { ...note, ...updates } : note
          ) || [],
        },
      }));
    }
  };

  const handleDeleteNote = (id: string) => {
    if (selectedRangeId) {
      setCalendarData(prev => ({
        ...prev,
        rangeNotes: {
          ...prev.rangeNotes,
          [selectedRangeId]: prev.rangeNotes[selectedRangeId]?.filter(note => note.id !== id) || [],
        },
      }));
    } else if (selectedDate) {
      const dateKey = format(selectedDate, 'yyyy-MM-dd');
      setCalendarData(prev => ({
        ...prev,
        singleNotes: {
          ...prev.singleNotes,
          [dateKey]: prev.singleNotes[dateKey]?.filter(note => note.id !== id) || [],
        },
      }));
    }
  };

  const handleRangeStartChange = (date: Date | null) => {
    setTempRangeStart(date);
    if (date && tempRangeEnd && date > tempRangeEnd) {
      setTempRangeEnd(null);
    }
  };

  const handleRangeEndChange = (date: Date | null) => {
    if (tempRangeStart && date && date < tempRangeStart) {
      setTempRangeEnd(tempRangeStart);
      setTempRangeStart(date);
    } else {
      setTempRangeEnd(date);
    }
  };

  const confirmRange = () => {
    if (tempRangeStart && tempRangeEnd) {
      const rangeId = `range-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const newRange: DateRange = {
        id: rangeId,
        start: format(tempRangeStart, 'yyyy-MM-dd'),
        end: format(tempRangeEnd, 'yyyy-MM-dd'),
        label: `${format(tempRangeStart, 'dd-MM-yy')} to ${format(tempRangeEnd, 'dd-MM-yy')}`,
      };

      setCalendarData(prev => ({
        ...prev,
        ranges: [...prev.ranges, newRange],
      }));

      setTempRangeStart(null);
      setTempRangeEnd(null);
      setSelectedRangeId(rangeId);
    }
  };

  const clearTempRange = () => {
    setTempRangeStart(null);
    setTempRangeEnd(null);
  };

  const handleRangeClick = (rangeId: string) => {
    handleDateClick(null as any);
    setSelectedRangeId(rangeId);
  };

  const handleCalendarDateClick = (date: Date) => {
    setSelectedRangeId(null);
    handleDateClick(date);
  };

  const handleDeleteRange = (rangeId: string) => {
    setCalendarData(prev => ({
      ...prev,
      ranges: prev.ranges.filter(r => r.id !== rangeId),
      rangeNotes: {
        ...prev.rangeNotes,
        [rangeId]: undefined,
      },
    }));
    
    if (selectedRangeId === rangeId) {
      setSelectedRangeId(null);
    }
  };

  const selectedRangeObj = selectedRangeId
    ? calendarData.ranges.find(r => r.id === selectedRangeId)
    : null;

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900 transition-colors duration-300">
        
        <Header
          currentMonth={currentMonth}
          onPreviousMonth={handlePreviousMonth}
          onNextMonth={handleNextMonth}
          onToday={goToToday}
          onMonthChange={handleMonthChangeWithDirection}
          onYearChange={handleYearChangeWithDirection}
          theme={theme}
          onThemeToggle={toggleTheme}
        />

        <div className="max-w-[1800px] mx-auto px-4 md:px-6 lg:px-8 py-6 lg:py-8 perspective-[2000px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={format(currentMonth, 'yyyy-MM')}
              initial={{ 
                rotateY: monthChangeDirection === 'right' ? 90 : -90,
                opacity: 0,
              }}
              animate={{ 
                rotateY: 0,
                opacity: 1,
              }}
              exit={{ 
                rotateY: monthChangeDirection === 'right' ? -90 : 90,
                opacity: 0,
              }}
              transition={{ 
                duration: 0.6,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border-4 border-gray-200 dark:border-gray-700 overflow-hidden"
              style={{
                transformStyle: 'preserve-3d',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05), inset 0 2px 4px rgba(255, 255, 255, 0.5)',
              }}
            >
              <HeroSection
                currentMonth={currentMonth}
                theme={theme}
              />

              <div className="p-6 md:p-8 lg:p-10 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-800 dark:via-gray-850 dark:to-gray-900">
                
                <EmailSetupNotice isConfigured={isEmailJSConfigured()} />

                {/* Desktop Range Selector */}
                <div className="mb-6 hidden md:block">
                  <RangeSelector
                    startDate={tempRangeStart}
                    endDate={tempRangeEnd}
                    onStartDateChange={handleRangeStartChange}
                    onEndDateChange={handleRangeEndChange}
                    availableDates={availableDates}
                    onConfirm={confirmRange}
                    onClearTemp={clearTempRange}
                    ranges={calendarData.ranges}
                    selectedRangeId={selectedRangeId}
                    onRangeClick={handleRangeClick}
                    onRangeDelete={handleDeleteRange}
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                  <div className="lg:col-span-8 xl:col-span-9">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 border-gray-200 dark:border-gray-700 p-6 lg:p-8"
                         style={{
                           boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06), 0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                         }}>
                      <CalendarGrid
                        days={calendarDays}
                        onDayClick={handleCalendarDateClick}
                        isDayToday={isDayToday}
                        isDayInCurrentMonth={isDayInCurrentMonth}
                        isDayRangeStart={(date) => 
                          tempRangeStart ? format(date, 'yyyy-MM-dd') === format(tempRangeStart, 'yyyy-MM-dd') : false
                        }
                        isDayRangeEnd={(date) => 
                          tempRangeEnd ? format(date, 'yyyy-MM-dd') === format(tempRangeEnd, 'yyyy-MM-dd') : false
                        }
                        isDayInRange={(date) => {
                          const isDropdownRange = tempRangeStart && tempRangeEnd
                            ? date >= tempRangeStart && date <= tempRangeEnd
                            : false;
                          return isDropdownRange;
                        }}
                        hasNotes={hasNotes}
                        selectedDate={selectedDate}
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-4 xl:col-span-3">
                    <NotesPanel
                      selectedDate={selectedDate}
                      selectedRange={selectedRangeObj}
                      notes={currentNotes}
                      onAddTask={() => setIsAddTaskModalOpen(true)}
                      onViewAll={() => setIsViewAllModalOpen(true)}
                      onEdit={handleEditNote}
                      onDelete={handleDeleteNote}
                      onViewNote={setViewingNote}
                    />
                  </div>
                </div>

                {/* Mobile Range Selector */}
                <div className="mt-6 block md:hidden">
                  <RangeSelector
                    startDate={tempRangeStart}
                    endDate={tempRangeEnd}
                    onStartDateChange={handleRangeStartChange}
                    onEndDateChange={handleRangeEndChange}
                    availableDates={availableDates}
                    onConfirm={confirmRange}
                    onClearTemp={clearTempRange}
                    ranges={calendarData.ranges}
                    selectedRangeId={selectedRangeId}
                    onRangeClick={handleRangeClick}
                    onRangeDelete={handleDeleteRange}
                  />
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <AddTaskModal
          isOpen={isAddTaskModalOpen}
          onClose={() => setIsAddTaskModalOpen(false)}
          onAdd={handleAddNote}
          selectedDate={selectedDate}
          selectedRange={selectedRangeObj}
        />

        <ViewAllNotesModal
          isOpen={isViewAllModalOpen}
          onClose={() => setIsViewAllModalOpen(false)}
          notes={currentNotes}
          selectedDate={selectedDate}
          selectedRange={selectedRangeObj}
          onEdit={handleEditNote}
          onDelete={handleDeleteNote}
          viewingNote={viewingNote}
          onViewNote={setViewingNote}
        />
      </div>
    </div>
  );
}