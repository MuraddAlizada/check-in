"use client";

import React, { useEffect } from "react";
import { useBooking } from "@/context/BookingContext";
import { countries } from "@/data/constants";
import { formatDate } from "@/utils/dateUtils";

interface SavedBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoad: (id: string) => void;
}

export default function SavedBookingsModal({
  isOpen,
  onClose,
  onLoad,
}: SavedBookingsModalProps) {
  const { savedBookings, deleteSavedBooking } = useBooking();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const getDestinationName = (countryId: number | null) => {
    if (!countryId) return "Unknown";
    const country = countries.find((c) => c.id === countryId);
    return country?.name || "Unknown";
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 animate-backdrop"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-modal max-h-[80vh] flex flex-col">
        <div className="h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500" />

        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Saved Bookings</h3>
                <p className="text-sm text-gray-500">{savedBookings.length} booking{savedBookings.length !== 1 ? "s" : ""} saved</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 custom-dropdown-scroll">
          {savedBookings.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <p className="text-gray-500 font-medium">No saved bookings yet</p>
              <p className="text-sm text-gray-400 mt-1">Save a booking to access it later</p>
            </div>
          ) : (
            <div className="space-y-3">
              {savedBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-blue-300 hover:bg-blue-50/30 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-gray-800 truncate">
                          {getDestinationName(booking.state.destinationCountry)}
                        </span>
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                          {booking.state.numberOfDays} day{booking.state.numberOfDays !== 1 ? "s" : ""}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span>{formatDate(booking.state.startDate)}</span>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        Saved {new Date(booking.savedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          onLoad(booking.id);
                          onClose();
                        }}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-all duration-200 btn-press"
                      >
                        Load
                      </button>
                      <button
                        onClick={() => deleteSavedBooking(booking.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full py-2.5 text-sm font-semibold text-gray-700 bg-white hover:bg-gray-100 rounded-xl transition-all duration-200 border border-gray-200 btn-press"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
