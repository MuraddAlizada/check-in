"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useBooking } from "@/context/BookingContext";
import { hotels, meals, countries, boardTypes } from "@/data/constants";
import { formatDate } from "@/utils/dateUtils";
import { destinationImages } from "@/utils/destinationImages";

interface BookingConfirmationProps {
  onReset?: () => void;
}

export default function BookingConfirmation({ onReset }: BookingConfirmationProps) {
  const { state, resetBooking } = useBooking();
  const printRef = useRef<HTMLDivElement>(null);

  const citizenshipCountry = countries.find((c) => c.id === state.citizenship);
  const destinationCountry = countries.find((c) => c.id === state.destinationCountry);
  const selectedBoardType = boardTypes.find((bt) => bt.code === state.boardType);

  const destinationName = destinationCountry?.name || "";
  const availableHotels = destinationName ? hotels[destinationName] || [] : [];
  const availableMeals = destinationName ? meals[destinationName] : { dinner: [], lunch: [] };
  const destinationImage = destinationName ? destinationImages[destinationName] || destinationImages["Turkey"] : destinationImages["Turkey"];

  const calculateDayTotal = (selection: typeof state.dailySelections[0]) => {
    let total = 0;

    const hotel = availableHotels.find((h) => h.id === selection.hotelId);
    if (hotel) total += hotel.price;

    const lunch = availableMeals.lunch.find((m) => m.id === selection.lunchId);
    if (lunch) total += lunch.price;

    const dinner = availableMeals.dinner.find((m) => m.id === selection.dinnerId);
    if (dinner) total += dinner.price;

    return total;
  };

  const calculateGrandTotal = () => {
    return state.dailySelections.reduce((sum, selection) => sum + calculateDayTotal(selection), 0);
  };

  const handleBackHome = () => {
    // Reset step first to ensure we go back to step 1
    if (onReset) {
      onReset();
    }
    // Then reset booking state
    resetBooking();
    // Scroll to top
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div ref={printRef} className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 transition-all duration-300 print-bg-white">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
          <svg
            className="w-12 h-12 text-green-600"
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
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Booking Confirmed! 🎉
        </h2>
        <p className="text-gray-600 text-lg">
          Your booking has been submitted successfully
        </p>
      </div>

      {/* Print PDF Button - Only visible on screen */}
      <div className="flex justify-center mb-6 no-print">
        <button
          onClick={handlePrintPDF}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg btn-press"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print PDF
        </button>
      </div>

      <div className="bg-linear-to-br from-blue-50 to-cyan-50 rounded-xl p-6 mb-6 border border-blue-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Booking Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white/70 rounded-lg p-4">
            <span className="text-xs text-gray-500 uppercase block mb-1">Citizenship</span>
            <p className="font-semibold text-gray-800">{citizenshipCountry?.name || "N/A"}</p>
          </div>
          <div className="bg-white/70 rounded-lg p-4">
            <span className="text-xs text-gray-500 uppercase block mb-1">Destination</span>
            <p className="font-semibold text-gray-800">{destinationCountry?.name || "N/A"}</p>
          </div>
          <div className="bg-white/70 rounded-lg p-4">
            <span className="text-xs text-gray-500 uppercase block mb-1">Start Date</span>
            <p className="font-semibold text-gray-800">{formatDate(state.startDate)}</p>
          </div>
          <div className="bg-white/70 rounded-lg p-4">
            <span className="text-xs text-gray-500 uppercase block mb-1">Duration</span>
            <p className="font-semibold text-gray-800">{state.numberOfDays} day{state.numberOfDays !== 1 ? "s" : ""}</p>
          </div>
          <div className="bg-white/70 rounded-lg p-4">
            <span className="text-xs text-gray-500 uppercase block mb-1">Board Type</span>
            <p className="font-semibold text-gray-800">{selectedBoardType?.name || "N/A"}</p>
          </div>
          <div className="bg-white/70 rounded-lg p-4">
            <span className="text-xs text-gray-500 uppercase block mb-1">Total Amount</span>
            <p className="font-semibold text-gray-800 text-lg">${calculateGrandTotal()}</p>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <Image
              src={destinationImage}
              alt={destinationName || "Destination"}
              width={128}
              height={128}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Summary of Days */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Your Itinerary</h3>
        <div className="space-y-3">
          {state.dailySelections.map((selection, index) => {
            const hotel = availableHotels.find((h) => h.id === selection.hotelId);
            const lunch = availableMeals.lunch.find((m) => m.id === selection.lunchId);
            const dinner = availableMeals.dinner.find((m) => m.id === selection.dinnerId);
            const dayTotal = calculateDayTotal(selection);

            return (
              <div
                key={index}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200 break-inside-avoid"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">
                      Day {selection.day} - {formatDate(selection.date)}
                    </p>
                    <div className="text-sm text-gray-600 mt-1">
                      <span>{hotel?.name || "No hotel selected"}</span>
                      {lunch && <span className="ml-2">• Lunch: {lunch.name}</span>}
                      {dinner && <span className="ml-2">• Dinner: {dinner.name}</span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">${dayTotal}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Back Home Button - Only visible on screen */}
      <div className="flex justify-center no-print">
        <button
          onClick={handleBackHome}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2 btn-press"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          Back to Home
        </button>
      </div>
    </div>
  );
}
