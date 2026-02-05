"use client";

import React from "react";
import { useBooking } from "@/context/BookingContext";
import { countries, boardTypes } from "@/data/constants";
import CustomDropdown from "@/components/ui/CustomDropdown";
import DatePicker from "@/components/ui/DatePicker";

export default function InitialConfiguration() {
  const { state, setCitizenship, setStartDate, setNumberOfDays, setDestinationCountry, setBoardType } = useBooking();

  const today = new Date().toISOString().split("T")[0];

  // Prepare options for dropdowns
  const countryOptions = countries.map((country) => ({
    value: country.id,
    label: country.name,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 transition-all duration-300">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Tell us about your trip
      </h2>
      <p className="text-gray-600 mb-6">Fill in the details to get started with your booking</p>

      <div className="space-y-6">
        {/* Citizenship */}
        <CustomDropdown
          label={
            <>
              Citizenship <span className="text-red-500">*</span>
            </>
          }
          options={countryOptions}
          value={state.citizenship || null}
          onChange={(value) => {
            if (value) {
              setCitizenship(Number(value));
            }
          }}
          placeholder="Select your country"
        />

        {/* Date Range */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DatePicker
            label={
              <>
                Start Date <span className="text-red-500">*</span>
              </>
            }
            value={state.startDate}
            onChange={setStartDate}
            min={today}
            placeholder="Select start date"
          />
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Number of Days <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={state.numberOfDays || ""}
              onChange={(e) => setNumberOfDays(Number(e.target.value))}
              min="1"
              max="30"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white text-gray-800"
            />
          </div>
        </div>

        {/* Destination Country */}
        <CustomDropdown
          label={
            <>
              Destination Country <span className="text-red-500">*</span>
            </>
          }
          options={countryOptions}
          value={state.destinationCountry || null}
          onChange={(value) => {
            if (value) {
              setDestinationCountry(Number(value));
            }
          }}
          placeholder="Select destination"
        />

        {/* Board Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Board Type <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {boardTypes.map((board) => (
              <label
                key={board.code}
                className={`flex flex-col p-5 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                  state.boardType === board.code
                    ? "border-blue-500 bg-blue-50 shadow-md"
                    : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/30 bg-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="boardType"
                    value={board.code}
                    checked={state.boardType === board.code}
                    onChange={(e) => setBoardType(e.target.value as "FB" | "HB" | "NB")}
                    className="w-5 h-5 text-blue-600 focus:ring-blue-500 mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {/* All board types show 3 food icons - showing quantity */}
                      <div className={`p-2.5 rounded-lg transition-colors ${state.boardType === board.code ? "bg-blue-100" : "bg-gray-100"}`}>
                        <div className="flex items-center gap-1.5">
                          {/* Breakfast Icon - Vegetable/Fruit */}
                          <div className={`relative ${board.code === "NB" ? "opacity-40" : ""}`}>
                            <svg className={`w-7 h-7 ${board.code === "NB" ? "text-gray-400" : "text-blue-600"}`} fill="currentColor" viewBox="0 0 24 24">
                              {/* Carrot/Vegetable icon */}
                              <path d="M12 4C8 4 5 7 5 11c0 2 1 3.5 2 4.5l-1 1.5c-.5.5-.5 1.5 0 2l1 1c.5.5 1.5.5 2 0l1.5-1c1 1 2.5 2 4.5 2 4 0 7-3 7-7s-3-7-7-7zm-2 6c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1zm4 0c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1zm-2 4c-1.5 0-3-1-3-2.5 0-.3.1-.6.2-.9.2-.3.5-.6.8-.6.5 0 1 .5 1 1 0 .3-.1.5-.3.7-.2.2-.5.3-.7.3 0 0 0 0 0 0 .5 0 1 .5 1 1s-.5 1-1 1z"/>
                              {/* Leaf details */}
                              <path d="M10 8c-.3 0-.5.1-.7.3-.2.2-.3.4-.3.7 0 .3.1.5.3.7.2.2.4.3.7.3.3 0 .5-.1.7-.3.2-.2.3-.4.3-.7 0-.3-.1-.5-.3-.7-.2-.2-.4-.3-.7-.3z" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                            </svg>
                            {board.code === "FB" || board.code === "HB" ? (
                              <span className="absolute -top-1 -right-1 text-[10px] font-bold text-green-600 bg-white rounded-full w-4 h-4 flex items-center justify-center">✓</span>
                            ) : (
                              <span className="absolute -top-1 -right-1 text-[10px] font-bold text-red-600 bg-white rounded-full w-4 h-4 flex items-center justify-center">✗</span>
                            )}
                          </div>
                          {/* Lunch Icon - Pizza */}
                          <div className={`relative ${board.code === "NB" ? "opacity-40" : ""}`}>
                            <svg className={`w-7 h-7 ${board.code === "NB" ? "text-gray-400" : "text-blue-600"}`} fill="currentColor" viewBox="0 0 24 24">
                              {/* Pizza slice */}
                              <path d="M12 2C6.5 2 2 6.5 2 12c0 5.5 4.5 10 10 10 5.5 0 10-4.5 10-10C22 6.5 17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8 0-4.4 3.6-8 8-8s8 3.6 8 8c0 4.4-3.6 8-8 8z"/>
                              {/* Pizza base with slice cut */}
                              <path d="M12 2L4 20c1.5 1.5 3.5 2 5.5 2 2 0 4-.5 5.5-2L12 2z" fill="currentColor" opacity="0.9"/>
                              {/* Pepperoni/toppings */}
                              <circle cx="8" cy="10" r="1.5" fill="currentColor" opacity="0.8"/>
                              <circle cx="12" cy="8" r="1.5" fill="currentColor" opacity="0.8"/>
                              <circle cx="10" cy="14" r="1.5" fill="currentColor" opacity="0.8"/>
                              <circle cx="14" cy="12" r="1.5" fill="currentColor" opacity="0.8"/>
                            </svg>
                            {board.code === "FB" || board.code === "HB" ? (
                              <span className="absolute -top-1 -right-1 text-[10px] font-bold text-green-600 bg-white rounded-full w-4 h-4 flex items-center justify-center">✓</span>
                            ) : (
                              <span className="absolute -top-1 -right-1 text-[10px] font-bold text-red-600 bg-white rounded-full w-4 h-4 flex items-center justify-center">✗</span>
                            )}
                          </div>
                          {/* Dinner Icon - Plate with food */}
                          <div className={`relative ${board.code === "NB" || board.code === "HB" ? "opacity-40" : ""}`}>
                            <svg className={`w-7 h-7 ${board.code === "NB" || board.code === "HB" ? "text-gray-400" : "text-blue-600"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <circle cx="12" cy="12" r="8" strokeWidth="1.5" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 9h6M9 12h6M9 15h6" />
                              <circle cx="9" cy="9" r="1" fill="currentColor" />
                              <circle cx="15" cy="9" r="1" fill="currentColor" />
                              <circle cx="12" cy="15" r="1" fill="currentColor" />
                            </svg>
                            {board.code === "FB" ? (
                              <span className="absolute -top-1 -right-1 text-[10px] font-bold text-green-600 bg-white rounded-full w-4 h-4 flex items-center justify-center">✓</span>
                            ) : (
                              <span className="absolute -top-1 -right-1 text-[10px] font-bold text-red-600 bg-white rounded-full w-4 h-4 flex items-center justify-center">✗</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className={`font-semibold ${state.boardType === board.code ? "text-blue-900" : "text-gray-800"}`}>
                          {board.name}
                        </div>
                        <div className={`text-xs mt-1 ${state.boardType === board.code ? "text-blue-700" : "text-gray-500"}`}>
                          {board.code === "FB" && "Breakfast, Lunch & Dinner"}
                          {board.code === "HB" && "Breakfast & one meal"}
                          {board.code === "NB" && "No meals included"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

