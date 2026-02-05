"use client";

import React, { useState, useRef, useEffect, ReactNode } from "react";

interface Option {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface CustomDropdownProps {
  options: Option[];
  value: string | number | null;
  onChange: (value: string | number | null) => void;
  placeholder?: string;
  disabled?: boolean;
  label?: string | ReactNode;
  className?: string;
  direction?: "auto" | "up" | "down";
}

export default function CustomDropdown({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  disabled = false,
  label,
  className = "",
  direction = "auto",
}: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [openUpward, setOpenUpward] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    if (isOpen) {
      // Use a small delay to ensure the dropdown is fully rendered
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

  useEffect(() => {
    if (isOpen && highlightedIndex >= 0) {
      const optionElement = dropdownRef.current?.querySelector(
        `[data-index="${highlightedIndex}"]`
      ) as HTMLElement;
      if (optionElement) {
        optionElement.scrollIntoView({ block: "nearest" });
      }
    }
  }, [highlightedIndex, isOpen]);

  // Calculate if dropdown should open upward
  useEffect(() => {
    if (!isOpen) return;

    if (direction === "up") {
      setOpenUpward(true);
      return;
    }

    if (direction === "down") {
      setOpenUpward(false);
      return;
    }

    if (buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - buttonRect.bottom;
      const spaceAbove = buttonRect.top;
      const dropdownHeight = 300; // max height
      
      // Open upward if there's not enough space below but enough space above
      setOpenUpward(spaceBelow < dropdownHeight && spaceAbove > spaceBelow);
    }
  }, [isOpen, direction]);

  const handleSelect = (option: Option) => {
    if (option.disabled) return;
    onChange(option.value);
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        if (isOpen && highlightedIndex >= 0) {
          const option = options[highlightedIndex];
          if (option && !option.disabled) {
            handleSelect(option);
          }
        } else {
          setIsOpen(true);
        }
        break;
      case "Escape":
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex((prev) => {
            const next = prev + 1;
            return next >= options.length ? prev : next;
          });
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (isOpen) {
          setHighlightedIndex((prev) => {
            const next = prev - 1;
            return next < 0 ? -1 : next;
          });
        }
        break;
    }
  };

  return (
    <div className={`relative ${className}`} style={{ zIndex: isOpen ? 9999 : 'auto' }}>
      {label && (
        <div className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
        </div>
      )}
      <div className="relative">
        <button
          ref={buttonRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!disabled) {
              setIsOpen(!isOpen);
            }
          }}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 outline-none text-left flex items-center justify-between cursor-pointer ${
            disabled
              ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
              : isOpen
              ? "bg-white text-gray-800 border-blue-500 ring-2 ring-blue-200"
              : "bg-white text-gray-800 border-gray-300 hover:border-gray-400"
          }`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className={selectedOption ? "text-gray-800" : "text-gray-500"}>
            {selectedOption ? selectedOption.label : placeholder}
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
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* Dropdown Menu */}
        <div
          ref={dropdownRef}
          className={`absolute z-[9999] w-full bg-white border-2 border-gray-200 rounded-xl shadow-2xl overflow-hidden transition-all duration-300 ease-out custom-dropdown-scroll ${
            openUpward ? "bottom-full mb-2" : "top-full mt-2"
          } ${
            isOpen
              ? "opacity-100 translate-y-0 pointer-events-auto scale-100"
              : openUpward
              ? "opacity-0 translate-y-2 pointer-events-none scale-95"
              : "opacity-0 -translate-y-2 pointer-events-none scale-95"
          }`}
          style={{
            maxHeight: "300px",
            overflowY: "auto",
            position: "absolute",
          }}
          role="listbox"
          onClick={(e) => {
            e.stopPropagation();
          }}
          onMouseDown={(e) => {
            e.stopPropagation();
          }}
          onMouseUp={(e) => {
            e.stopPropagation();
          }}
        >
          {options.length === 0 ? (
            <div className="px-4 py-3 text-gray-500 text-sm">No options available</div>
          ) : (
            options.map((option, index) => (
              <div
                key={option.value}
                data-index={index}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  if (!option.disabled) {
                    handleSelect(option);
                  }
                }}
                onMouseDown={(e) => {
                  e.stopPropagation();
                }}
                onMouseUp={(e) => {
                  e.stopPropagation();
                  if (!option.disabled) {
                    handleSelect(option);
                  }
                }}
                onMouseEnter={() => setHighlightedIndex(index)}
                className={`px-4 py-3 cursor-pointer transition-all duration-150 select-none ${
                  option.disabled
                    ? "text-gray-400 cursor-not-allowed bg-gray-50"
                    : index === highlightedIndex || option.value === value
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                } ${
                  option.value === value ? "bg-blue-100" : ""
                }`}
                role="option"
                aria-selected={option.value === value}
              >
                <div className="flex items-center justify-between">
                  <span>{option.label}</span>
                  {option.value === value && (
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
