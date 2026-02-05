"use client";

import React from "react";
import { useBooking } from "@/context/BookingContext";
import { hotels, meals, countries, boardTypes } from "@/data/constants";
import { formatDate, formatDateShort } from "@/utils/dateUtils";
import { destinationImages } from "@/utils/destinationImages";
import Image from "next/image";
import { BackgroundIcon } from "./BackgroundIcons";

const cardColors = [
  { bg: "from-amber-50 to-orange-50", pattern: "bg-amber-100/30", icon: "sun", color: "text-amber-400" },
  { bg: "from-teal-50 to-cyan-50", pattern: "bg-teal-100/30", icon: "cloud", color: "text-teal-400" },
  { bg: "from-purple-50 to-pink-50", pattern: "bg-purple-100/30", icon: "star", color: "text-purple-400" },
  { bg: "from-green-50 to-emerald-50", pattern: "bg-green-100/30", icon: "moon", color: "text-green-400" },
  { bg: "from-blue-50 to-indigo-50", pattern: "bg-blue-100/30", icon: "rainbow", color: "text-blue-400" },
  { bg: "from-rose-50 to-red-50", pattern: "bg-rose-100/30", icon: "sunset", color: "text-rose-400" },
];

export default function Summary() {
  const { state } = useBooking();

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

  if (!state.citizenship || !state.startDate || !state.numberOfDays || !state.destinationCountry || !state.boardType) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 transition-all duration-300">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Review your booking
        </h2>
        <p className="text-gray-500 text-center py-8">
          Please complete all configuration steps to view the summary.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Review your booking
        </h2>
        <p className="text-gray-600">Please review all details before confirming your booking</p>
      </div>

      <div className="bg-linear-to-r from-blue-600 via-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4">Trip Overview</h3>
              <div className="grid grid-cols-2 gap-4">
                
                <div>
                  <span className="text-xs text-blue-100 uppercase block mb-1">Destination</span>
                  <p className="font-semibold text-white text-lg">{destinationCountry?.name}</p>
                </div>
                <div>
                  <span className="text-xs text-blue-100 uppercase block mb-1">Start Date</span>
                  <p className="font-semibold text-white text-lg">{formatDate(state.startDate)}</p>
                </div>
                <div>
                  <span className="text-xs text-blue-100 uppercase block mb-1">Duration</span>
                  <p className="font-semibold text-white text-lg">{state.numberOfDays} day{state.numberOfDays !== 1 ? "s" : ""}</p>
                </div>
                <div>
                  <span className="text-xs text-blue-100 uppercase block mb-1">Board Type</span>
                  <p className="font-semibold text-white text-lg">{selectedBoardType?.name}</p>
                </div>
              </div>
            </div>

            <div className="text-right md:text-left md:border-l md:border-white/30 md:pl-8">
              <div className="text-sm text-blue-100 mb-2 uppercase">Grand Total</div>
              <div className="text-5xl font-bold mb-2">${calculateGrandTotal()}</div>
              <p className="text-blue-100 text-sm">
                Total for {state.numberOfDays} day{state.numberOfDays !== 1 ? "s" : ""} including hotel and meals
              </p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4 pt-2">Daily Itinerary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {state.dailySelections.map((selection, index) => {
            const hotel = availableHotels.find((h) => h.id === selection.hotelId);
            const lunch = availableMeals.lunch.find((m) => m.id === selection.lunchId);
            const dinner = availableMeals.dinner.find((m) => m.id === selection.dinnerId);
            const dayTotal = calculateDayTotal(selection);
            const colorScheme = cardColors[index % cardColors.length];

            return (
              <div
                key={index}
                className={`relative rounded-2xl shadow-lg overflow-hidden border-2 border-white/50 bg-linear-to-br ${colorScheme.bg} transition-all duration-300 hover:shadow-xl card-hover break-inside-avoid`}
              >
                <div className={`absolute inset-0 ${colorScheme.pattern} opacity-50`} />
                
                <div className={`absolute top-4 right-4 w-24 h-24 ${colorScheme.color} opacity-20`}>
                  <BackgroundIcon type={colorScheme.icon as any} className="w-full h-full" />
                </div>
                <div className={`absolute bottom-4 left-4 w-16 h-16 ${colorScheme.color} opacity-15`}>
                  <BackgroundIcon type={colorScheme.icon as any} className="w-full h-full" />
                </div>

                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-white/80 shadow-md flex items-center justify-center overflow-hidden border-2 border-white">
                        <Image
                          src={destinationImage}
                          alt={destinationName || "Destination"}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-800">
                          Day {selection.day}
                        </h4>
                        <p className="text-sm text-gray-600">{formatDateShort(selection.date)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-800">${dayTotal}</div>
                      <div className="text-xs text-gray-600">Total</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-white/50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                          </svg>
                          <span className="text-sm font-semibold text-gray-700">Hotel</span>
                        </div>
                        <span className="text-sm font-medium text-gray-800">
                          {hotel ? hotel.name : "Not selected"}
                        </span>
                      </div>
                      {hotel && (
                        <div className="text-xs text-gray-600 mt-1 ml-7">
                          ${hotel.price}/night
                        </div>
                      )}
                    </div>

                    {lunch && (
                      <div className="bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-white/50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-sm font-semibold text-gray-700">Lunch</span>
                          </div>
                          <span className="text-sm font-medium text-gray-800">{lunch.name}</span>
                        </div>
                        <div className="text-xs text-gray-600 mt-1 ml-7">
                          ${lunch.price}
                        </div>
                      </div>
                    )}

                    {dinner && (
                      <div className="bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-white/50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            <span className="text-sm font-semibold text-gray-700">Dinner</span>
                          </div>
                          <span className="text-sm font-medium text-gray-800">{dinner.name}</span>
                        </div>
                        <div className="text-xs text-gray-600 mt-1 ml-7">
                          ${dinner.price}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
