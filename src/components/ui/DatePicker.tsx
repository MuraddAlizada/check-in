"use client";

import React, { useState, useRef, useEffect } from "react";

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  min?: string;
  max?: string;
  label?: string | React.ReactNode;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export default function DatePicker({
  value,
  onChange,
  min,
  max,
  label,
  placeholder = "Select date",
  disabled = false,
  className = "",
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    value ? new Date(value) : null
  );
  const [currentMonth, setCurrentMonth] = useState(
    selectedDate || new Date()
  );
  const [showMonthSelector, setShowMonthSelector] = useState(false);
  const [showYearSelector, setShowYearSelector] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (value) {
      const date = new Date(value);
      setSelectedDate(date);
      setCurrentMonth(date);
    } else {
      setSelectedDate(null);
      setCurrentMonth(new Date());
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setIsOpen(false);
        setShowMonthSelector(false);
        setShowYearSelector(false);
      }
    };

    if (isOpen) {
      setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutside, true);
        document.addEventListener("click", handleClickOutside, true);
      }, 0);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside, true);
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, [isOpen]);

  const formatDate = (date: Date | null): string => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getDaysInMonth = (date: Date): number => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date): number => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isDateDisabled = (date: Date): boolean => {
    if (min) {
      const minDate = new Date(min);
      minDate.setHours(0, 0, 0, 0);
      if (date < minDate) return true;
    }
    if (max) {
      const maxDate = new Date(max);
      maxDate.setHours(23, 59, 59, 999);
      if (date > maxDate) return true;
    }
    return false;
  };

  const isToday = (date: Date): boolean => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date: Date): boolean => {
    if (!selectedDate) return false;
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  const handleDateSelect = (day: number) => {
    const newDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    if (!isDateDisabled(newDate)) {
      setSelectedDate(newDate);
      const formattedDate = newDate.toISOString().split("T")[0];
      onChange(formattedDate);
      setIsOpen(false);
    }
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  const handleMonthSelect = (monthIndex: number) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), monthIndex, 1));
    setShowMonthSelector(false);
  };

  const handleYearSelect = (year: number) => {
    setCurrentMonth(new Date(year, currentMonth.getMonth(), 1));
    setShowYearSelector(false);
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthNamesShort = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 16 }, (_, i) => currentYear - 5 + i);

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  return (
    <div className={`relative ${className}`} style={{ zIndex: isOpen ? 50 : 1 }}>
      {label && (
        <div className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
        </div>
      )}
      <div className="relative" style={{ zIndex: isOpen ? 50 : 1 }}>
        <button
          ref={buttonRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!disabled) {
              setIsOpen(!isOpen);
              setShowMonthSelector(false);
              setShowYearSelector(false);
            }
          }}
          disabled={disabled}
          className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 outline-none text-left flex items-center justify-between cursor-pointer ${
            disabled
              ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
              : isOpen
              ? "bg-white text-gray-800 border-blue-500 ring-2 ring-blue-200"
              : "bg-white text-gray-800 border-gray-300 hover:border-gray-400"
          }`}
        >
          <span className={selectedDate ? "text-gray-800" : "text-gray-500"}>
            {selectedDate ? formatDate(selectedDate) : placeholder}
          </span>
          <svg
            className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
              isOpen ? "transform rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </button>

        {/* Calendar Dropdown */}
        <div
          ref={datePickerRef}
          className={`absolute z-[9999] w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-2xl overflow-hidden transition-all duration-300 ease-out ${
            isOpen
              ? "opacity-100 translate-y-0 pointer-events-auto scale-100"
              : "opacity-0 -translate-y-2 pointer-events-none scale-95"
          }`}
          style={{
            position: "absolute",
            maxWidth: "280px",
          }}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {/* Calendar Header */}
          <div className="p-3 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={handlePreviousMonth}
                className="p-1.5 hover:bg-white/80 rounded-lg transition-all duration-200 cursor-pointer hover:scale-110 active:scale-95"
                type="button"
              >
                <svg
                  className="w-4 h-4 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              
              {/* Clickable Month/Year */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    setShowMonthSelector(!showMonthSelector);
                    setShowYearSelector(false);
                  }}
                  className="px-2 py-1 text-sm font-semibold text-gray-800 hover:bg-white/80 rounded-lg transition-all duration-200 cursor-pointer hover:text-blue-600"
                  type="button"
                >
                  {monthNames[currentMonth.getMonth()]}
                </button>
                <button
                  onClick={() => {
                    setShowYearSelector(!showYearSelector);
                    setShowMonthSelector(false);
                  }}
                  className="px-2 py-1 text-sm font-semibold text-gray-800 hover:bg-white/80 rounded-lg transition-all duration-200 cursor-pointer hover:text-blue-600"
                  type="button"
                >
                  {currentMonth.getFullYear()}
                </button>
              </div>

              <button
                onClick={handleNextMonth}
                className="p-1.5 hover:bg-white/80 rounded-lg transition-all duration-200 cursor-pointer hover:scale-110 active:scale-95"
                type="button"
              >
                <svg
                  className="w-4 h-4 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Month Selector Dropdown */}
            {showMonthSelector && (
              <div className="absolute left-0 right-0 top-12 mx-3 bg-white rounded-lg shadow-xl border border-gray-200 z-50 animate-fade-in-fast overflow-hidden">
                <div className="grid grid-cols-3 gap-1 p-2">
                  {monthNamesShort.map((month, index) => (
                    <button
                      key={month}
                      onClick={() => handleMonthSelect(index)}
                      className={`px-2 py-2 text-xs font-medium rounded-lg transition-all duration-150 cursor-pointer ${
                        currentMonth.getMonth() === index
                          ? "bg-blue-500 text-white"
                          : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                      type="button"
                    >
                      {month}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Year Selector Dropdown */}
            {showYearSelector && (
              <div className="absolute left-0 right-0 top-12 mx-3 bg-white rounded-lg shadow-xl border border-gray-200 z-50 animate-fade-in-fast overflow-hidden">
                <div className="grid grid-cols-4 gap-1 p-2 max-h-48 overflow-y-auto custom-dropdown-scroll">
                  {years.map((year) => (
                    <button
                      key={year}
                      onClick={() => handleYearSelect(year)}
                      className={`px-2 py-2 text-xs font-medium rounded-lg transition-all duration-150 cursor-pointer ${
                        currentMonth.getFullYear() === year
                          ? "bg-blue-500 text-white"
                          : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                      type="button"
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Day Names */}
            <div className="grid grid-cols-7 gap-0.5">
              {dayNames.map((day) => (
                <div
                  key={day}
                  className="text-center text-[10px] font-semibold text-gray-500 py-1"
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          {/* Calendar Days */}
          <div className="p-2">
            <div className="grid grid-cols-7 gap-0.5">
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} className="aspect-square w-8 h-8" />;
                }

                const date = new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth(),
                  day
                );
                const disabled = isDateDisabled(date);
                const isSelectedDay = isSelected(date);
                const isTodayDay = isToday(date);

                return (
                  <button
                    key={day}
                    onClick={() => handleDateSelect(day)}
                    disabled={disabled}
                    className={`w-8 h-8 flex items-center justify-center text-xs rounded-lg transition-all duration-150 cursor-pointer ${
                      disabled
                        ? "text-gray-300 cursor-not-allowed"
                        : isSelectedDay
                        ? "bg-blue-500 text-white font-semibold shadow-md scale-105"
                        : isTodayDay
                        ? "bg-blue-100 text-blue-700 font-semibold hover:bg-blue-200"
                        : "text-gray-700 hover:bg-gray-100 hover:scale-105"
                    }`}
                    type="button"
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Today Button */}
          <div className="p-2 border-t border-gray-100 bg-gray-50">
            <button
              onClick={() => {
                const today = new Date();
                setCurrentMonth(today);
                if (!isDateDisabled(today)) {
                  setSelectedDate(today);
                  const formattedDate = today.toISOString().split("T")[0];
                  onChange(formattedDate);
                  setIsOpen(false);
                }
              }}
              className="w-full py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 cursor-pointer"
              type="button"
            >
              Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
