"use client";

import React from "react";
import { useBooking } from "@/context/BookingContext";
import { hotels, meals, countries } from "@/data/constants";
import { formatDateShort } from "@/utils/dateUtils";
import { destinationImages } from "@/utils/destinationImages";
import CustomDropdown from "@/components/ui/CustomDropdown";

export default function DailyConfiguration() {
  const { state, updateDaySelection } = useBooking();

  if (state.dailySelections.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 transition-all duration-300">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Select hotels and meals for each day
        </h2>
        <p className="text-gray-500 text-center py-8">
          Please complete the initial configuration to proceed with daily selections.
        </p>
      </div>
    );
  }

  const destinationCountry = countries.find((c) => c.id === state.destinationCountry);
  const destinationName = destinationCountry?.name || "";
  const availableHotels = destinationName ? hotels[destinationName] || [] : [];
  const availableMeals = destinationName ? meals[destinationName] : { dinner: [], lunch: [] };
  const destinationImage = destinationName ? destinationImages[destinationName] || destinationImages["Turkey"] : destinationImages["Turkey"];

  const handleMealChange = (dayIndex: number, mealType: "lunch" | "dinner", mealId: number | null) => {
    if (state.boardType === "HB") {
      if (mealType === "lunch" && mealId) {
        updateDaySelection(dayIndex, { lunchId: mealId, dinnerId: null });
      } else if (mealType === "dinner" && mealId) {
        updateDaySelection(dayIndex, { dinnerId: mealId, lunchId: null });
      } else {
        updateDaySelection(dayIndex, { [mealType === "lunch" ? "lunchId" : "dinnerId"]: mealId });
      }
    } else if (state.boardType === "FB") {
      updateDaySelection(dayIndex, { [mealType === "lunch" ? "lunchId" : "dinnerId"]: mealId });
    }
  };

  const hotelOptions = [
    { value: 0, label: "None" },
    ...availableHotels.map((hotel) => ({
      value: hotel.id,
      label: `${hotel.name} - $${hotel.price}/night`,
    })),
  ];

  const lunchOptions = [
    { value: 0, label: "None" },
    ...availableMeals.lunch.map((meal) => ({
      value: meal.id,
      label: `${meal.name} - $${meal.price}`,
    })),
  ];

  const dinnerOptions = [
    { value: 0, label: "None" },
    ...availableMeals.dinner.map((meal) => ({
      value: meal.id,
      label: `${meal.name} - $${meal.price}`,
    })),
  ];

  const totalCards = state.dailySelections.length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Select hotels and meals for each day
        </h2>
        <p className="text-gray-600">Choose your preferred hotel and meals for each day of your stay</p>
      </div>

      <div className="space-y-6 relative">
        {state.dailySelections.map((selection, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 card-hover"
            style={{ 
              position: 'relative',
              zIndex: totalCards - index, // Higher cards get lower z-index base, dropdowns will override
            }}
          >
            <div className="flex flex-col md:flex-row">
              <div className="relative w-full md:w-2/5 h-64 md:h-auto min-h-[300px] overflow-hidden rounded-tl-xl rounded-bl-xl">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${destinationImage})`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-2xl md:text-3xl font-bold mb-1">
                    Day {selection.day}
                  </div>
                  <div className="text-lg md:text-xl text-gray-200">
                    {formatDateShort(selection.date)}
                  </div>
                  <div className="text-xl md:text-2xl font-semibold mt-2">
                    {destinationName}
                  </div>
                </div>
              </div>

              <div 
                className="w-full md:w-3/5 p-6 md:p-8 relative"
                style={{ overflow: 'visible' }}
              >
                <div className="space-y-5" style={{ position: 'relative' }}>
                  <div style={{ position: 'relative', zIndex: 30 }}>
                    <CustomDropdown
                      label="Hotel"
                      options={hotelOptions}
                      value={selection.hotelId || 0}
                      onChange={(value) =>
                        updateDaySelection(index, { 
                          hotelId: value && value !== 0 ? Number(value) : null 
                        })
                      }
                      placeholder="Select hotel"
                      direction="down"
                    />
                  </div>

                  <div style={{ position: 'relative', zIndex: 20 }}>
                    <CustomDropdown
                      label={
                        <>
                          Lunch {state.boardType === "FB" && <span className="text-red-500">*</span>}
                        </>
                      }
                      options={lunchOptions}
                      value={selection.lunchId || 0}
                      onChange={(value) =>
                        handleMealChange(index, "lunch", value && value !== 0 ? Number(value) : null)
                      }
                      placeholder="Select lunch"
                      disabled={state.boardType === "NB"}
                      direction="down"
                    />
                  </div>

                  <div style={{ position: 'relative', zIndex: 10 }}>
                    <CustomDropdown
                      label={
                        <>
                          Dinner {state.boardType === "FB" && <span className="text-red-500">*</span>}
                        </>
                      }
                      options={dinnerOptions}
                      value={selection.dinnerId || 0}
                      onChange={(value) =>
                        handleMealChange(index, "dinner", value && value !== 0 ? Number(value) : null)
                      }
                      placeholder="Select dinner"
                      disabled={state.boardType === "NB"}
                      direction="down"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {state.boardType === "HB" && (
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg animate-fade-in">
          <p className="text-sm text-amber-800">
            <strong>Note:</strong> Half Board allows selection of either lunch OR dinner, not both.
          </p>
        </div>
      )}
    </div>
  );
}
