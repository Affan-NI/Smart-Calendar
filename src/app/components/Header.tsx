import { Calendar, ChevronLeft, ChevronRight, Moon, Sun, Menu, X } from 'lucide-react';
import { format } from 'date-fns';
import { ProfileMenu } from './ProfileMenu';
import { Theme } from '../types/calendar';
import { useState } from 'react';

interface HeaderProps {
  currentMonth: Date;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
  theme: Theme;
  onThemeToggle: () => void;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const YEARS = Array.from({ length: 36 }, (_, i) => 2000 + i);

export function Header({
  currentMonth,
  onPreviousMonth,
  onNextMonth,
  onToday,
  onMonthChange,
  onYearChange,
  theme,
  onThemeToggle,
}: HeaderProps) {
  const currentMonthIndex = currentMonth.getMonth();
  const currentYear = currentMonth.getFullYear();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-4">
        
        <div className="flex items-center justify-between gap-2">
          
          {/* Left Side - Today Button */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={onToday}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-medium shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Today</span>
            </button>
          </div>

          {/* Center - Month/Year Dropdowns & Navigation */}
          <div className="flex items-center gap-1 sm:gap-2 md:gap-4 flex-shrink min-w-0">
            
            <button
              onClick={onPreviousMonth}
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hover:scale-105 active:scale-95 flex-shrink-0"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>

            <select
              value={currentMonthIndex}
              onChange={(e) => onMonthChange(Number(e.target.value))}
              className="px-2 sm:px-4 py-2.5 max-w-[90px] sm:max-w-none truncate bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer hover:border-gray-400 dark:hover:border-gray-600 transition-colors shadow-sm text-sm sm:text-base"
            >
              {MONTHS.map((month, index) => (
                <option key={month} value={index}>
                  {month}
                </option>
              ))}
            </select>

            <select
              value={currentYear}
              onChange={(e) => onYearChange(Number(e.target.value))}
              className="px-2 sm:px-4 py-2.5 max-w-[90px] sm:max-w-none truncate bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer hover:border-gray-400 dark:hover:border-gray-600 transition-colors shadow-sm text-sm sm:text-base"
            >
              {YEARS.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>

            <button
              onClick={onNextMonth}
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hover:scale-105 active:scale-95 flex-shrink-0"
              aria-label="Next month"
            >
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Right Side - Desktop */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <button
              onClick={onThemeToggle}
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-600" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-400" />
              )}
            </button>

            <ProfileMenu />
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center  flex-shrink-0">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              ) : (
                <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-3 border-t border-gray-200 dark:border-gray-800 pt-4">
            <button
              onClick={onThemeToggle}
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-5 h-5 text-gray-600" />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun className="w-5 h-5 text-yellow-400" />
                  <span>Light Mode</span>
                </>
              )}
            </button>

            <div className="flex justify-center">
              <ProfileMenu />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}