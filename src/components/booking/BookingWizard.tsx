"use client";

import React, { useState, useEffect } from "react";
import { useBooking } from "@/context/BookingContext";
import InitialConfiguration from "./InitialConfiguration";
import DailyConfiguration from "./DailyConfiguration";
import Summary from "./Summary";
import BookingConfirmation from "./BookingConfirmation";
import Toast from "@/components/ui/Toast";
import ConfirmModal from "@/components/ui/ConfirmModal";
import SavedBookingsModal from "@/components/ui/SavedBookingsModal";

const STEP_STORAGE_KEY = "hotel-booking-current-step";

function loadCurrentStep(): number {
  if (typeof window === "undefined") {
    return 1;
  }
  
  try {
    const stored = localStorage.getItem(STEP_STORAGE_KEY);
    if (stored) {
      const step = parseInt(stored, 10);
      if (step >= 1 && step <= 4) {
        return step;
      }
    }
  } catch (error) {
    console.error("Error loading current step from localStorage:", error);
  }
  
  return 1;
}

export default function BookingWizard() {
  const { state, resetBooking, isCurrentBookingSaved, saveCurrentBooking, unsaveCurrentBooking, loadSavedBooking, savedBookings } = useBooking();
  const [currentStep, setCurrentStep] = useState(loadCurrentStep);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error" | "info">("success");

  const [showResetModal, setShowResetModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showUnsaveModal, setShowUnsaveModal] = useState(false);
  const [showSavedBookingsModal, setShowSavedBookingsModal] = useState(false);

  const isStep1Complete =
    state.citizenship &&
    state.startDate &&
    state.numberOfDays > 0 &&
    state.destinationCountry &&
    state.boardType;

  const isStep2Complete = state.dailySelections.length > 0 &&
    state.dailySelections.every(
      (selection) => selection.hotelId !== null
    );

  const steps = [
    { number: 1, title: "Initial Configuration", completed: isStep1Complete },
    { number: 2, title: "Daily Configuration", completed: isStep2Complete },
    { number: 3, title: "Summary & Payment", completed: false },
    { number: 4, title: "Confirmation", completed: currentStep === 4 },
  ];

  const hasData = 
    state.citizenship || 
    state.startDate || 
    state.numberOfDays > 0 || 
    state.destinationCountry || 
    state.boardType;

  const hasSavedBookings = savedBookings.length > 0;

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STEP_STORAGE_KEY, currentStep.toString());
      } catch (error) {
        console.error("Error saving current step to localStorage:", error);
      }
    }
  }, [currentStep]);

  useEffect(() => {
    if (!isStep1Complete && currentStep > 1) {
      setCurrentStep(1);
      if (typeof window !== "undefined") {
        localStorage.setItem(STEP_STORAGE_KEY, "1");
      }
    } else if (!isStep2Complete && currentStep > 2 && currentStep < 4) {
      setCurrentStep(2);
    } else if (!isStep1Complete && currentStep === 4) {
      setCurrentStep(1);
      if (typeof window !== "undefined") {
        localStorage.setItem(STEP_STORAGE_KEY, "1");
      }
    }
  }, [isStep1Complete, isStep2Complete, currentStep]);

  const handleNext = () => {
    if (currentStep < 4 && isStep1Complete) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      setTimeout(() => {
        const element = document.getElementById(`step-${nextStep}`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      const prevStep = currentStep - 1;
      setCurrentStep(prevStep);
      setTimeout(() => {
        const element = document.getElementById(`step-${prevStep}`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  const handleReset = () => {
    resetBooking();
    setCurrentStep(1);
    if (typeof window !== "undefined") {
      localStorage.setItem(STEP_STORAGE_KEY, "1");
    }
    setToastMessage("Booking reset successfully");
    setToastType("info");
    setShowToast(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  const handleSaveToggle = () => {
    if (isCurrentBookingSaved) {
      setShowUnsaveModal(true);
    } else {
      setShowSaveModal(true);
    }
  };

  const handleSaveConfirm = () => {
    saveCurrentBooking();
    setToastMessage("Booking saved successfully!");
    setToastType("success");
    setShowToast(true);
  };

  const handleUnsaveConfirm = () => {
    unsaveCurrentBooking();
    setToastMessage("Booking removed from saved");
    setToastType("info");
    setShowToast(true);
  };

  const handleLoadSavedBooking = (id: string) => {
    loadSavedBooking(id);
    setToastMessage("Booking loaded successfully!");
    setToastType("success");
    setShowToast(true);
    setCurrentStep(3);
    if (typeof window !== "undefined") {
      localStorage.setItem(STEP_STORAGE_KEY, "3");
    }
  };

  const handleConfirmBooking = () => {
    if (isCurrentBookingSaved) {
      unsaveCurrentBooking();
    }
    setToastMessage("Booking confirmed successfully! 🎉");
    setToastType("success");
    setShowToast(true);
    setCurrentStep(4);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  const LoadSavedButton = () => (
    hasSavedBookings ? (
      <button
        onClick={() => setShowSavedBookingsModal(true)}
        className="flex items-center gap-2 px-5 py-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-semibold transition-all duration-300 btn-press border border-indigo-200"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
        Load Saved ({savedBookings.length})
      </button>
    ) : null
  );

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Step Indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <div className="flex flex-col items-center flex-1 z-10">
                <div className="relative flex items-center justify-center">
                  {/* Pulsing rings - only show for current active step */}
                  {currentStep === step.number && (
                    <>
                      <div className="absolute top-1/2 left-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-400/40 animate-step-pulse-ring-1" />
                      <div className="absolute top-1/2 left-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-400/30 animate-step-pulse-ring-2" />
                      <div className="absolute top-1/2 left-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-400/20 animate-step-pulse-ring-3" />
                    </>
                  )}
                  <div
                    className={`relative z-10 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-base md:text-lg transition-all duration-300 ${
                      step.completed || currentStep > step.number
                        ? "bg-blue-600 text-white"
                        : currentStep === step.number
                        ? "bg-blue-500 text-white ring-4 ring-blue-200"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step.completed || currentStep > step.number ? (
                      <svg
                        className="w-5 h-5 md:w-6 md:h-6"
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
                    ) : (
                      step.number
                    )}
                  </div>
                </div>
                <div className="mt-2 text-center hidden sm:block">
                  <div
                    className={`text-xs md:text-sm font-semibold ${
                      currentStep === step.number
                        ? "text-blue-600"
                        : step.completed
                        ? "text-gray-700"
                        : "text-gray-400"
                    }`}
                  >
                    {step.title}
                  </div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 md:mx-4 transition-all duration-300 hidden sm:block ${
                    step.completed ? "bg-blue-600" : "bg-gray-200"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step 1 */}
        <div id="step-1" className={`${currentStep === 1 ? "block animate-fade-in" : "hidden"}`}>
        <InitialConfiguration />
        {isStep1Complete && (
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              {/* Reset Button */}
              {hasData && (
                <button
                  onClick={() => setShowResetModal(true)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-all duration-300 btn-press"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Reset
                </button>
              )}
              {/* Load Saved Button */}
              <LoadSavedButton />
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto sm:justify-end">
              <button
                onClick={handleNext}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg btn-press"
              >
                Next Step →
              </button>
            </div>
          </div>
        )}
        {/* Show Load Saved even if step not complete */}
        {!isStep1Complete && hasSavedBookings && (
          <div className="mt-8 flex justify-start">
            <LoadSavedButton />
          </div>
        )}
      </div>

      {/* Step 2 */}
      {isStep1Complete && (
        <div id="step-2" className={`${currentStep === 2 ? "block animate-fade-in" : "hidden"}`}>
          <DailyConfiguration />
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={handlePrevious}
                className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-3 rounded-lg font-semibold transition-all duration-300 btn-press"
              >
                ← Previous
              </button>
              {/* Reset Button */}
              {hasData && (
                <button
                  onClick={() => setShowResetModal(true)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-3 rounded-lg font-semibold transition-all duration-300 btn-press"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Reset
                </button>
              )}
              {/* Load Saved Button */}
              <LoadSavedButton />
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto sm:justify-end">
              {isStep2Complete && (
                <button
                  onClick={handleNext}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg btn-press"
                >
                  Next Step →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {isStep1Complete && isStep2Complete && (
        <div id="step-3" className={`${currentStep === 3 ? "block animate-fade-in" : "hidden"}`}>
          <Summary />
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={handlePrevious}
                className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-3 rounded-lg font-semibold transition-all duration-300 btn-press"
              >
                ← Previous
              </button>
              {/* Reset Button */}
              {hasData && (
                <button
                  onClick={() => setShowResetModal(true)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-3 rounded-lg font-semibold transition-all duration-300 btn-press"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Reset
                </button>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto sm:justify-end">
              {/* Save Button - Only on step 3 */}
              <button
                onClick={handleSaveToggle}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 btn-press ${
                  isCurrentBookingSaved
                    ? "bg-pink-100 text-pink-700 hover:bg-pink-200 border-2 border-pink-300"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-gray-200"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-5 w-5 transition-transform ${isCurrentBookingSaved ? "scale-110 text-pink-600" : ""}`}
                  fill={isCurrentBookingSaved ? "currentColor" : "none"}
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {isCurrentBookingSaved ? "Saved" : "Save"}
              </button>
              <button
                onClick={() => setShowConfirmModal(true)}
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg btn-press"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 4 - Confirmation */}
      {isStep1Complete && isStep2Complete && currentStep === 4 && (
        <div id="step-4" className="block animate-fade-in">
          <BookingConfirmation 
            onReset={() => {
              setCurrentStep(1);
              // Also clear step from localStorage
              if (typeof window !== "undefined") {
                localStorage.setItem(STEP_STORAGE_KEY, "1");
              }
            }} 
          />
        </div>
      )}

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        type={toastType}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        duration={4000}
      />

      {/* Reset Modal */}
      <ConfirmModal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        onConfirm={handleReset}
        title="Reset Booking"
        message="Are you sure you want to reset? All your booking data will be cleared and you'll start from the beginning."
        confirmText="Reset"
        cancelText="Cancel"
        type="danger"
      />

      {/* Confirm Booking Modal */}
      <ConfirmModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmBooking}
        title="Confirm Booking"
        message="Are you sure you want to confirm this booking? This action will finalize your reservation."
        confirmText="Confirm Booking"
        cancelText="Go Back"
        type="success"
      />

      {/* Save Modal */}
      <ConfirmModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onConfirm={handleSaveConfirm}
        title="Save Booking"
        message="Would you like to save this booking for later? You can access it anytime from your saved bookings."
        confirmText="Save"
        cancelText="Cancel"
        type="info"
      />

      {/* Unsave Modal */}
      <ConfirmModal
        isOpen={showUnsaveModal}
        onClose={() => setShowUnsaveModal(false)}
        onConfirm={handleUnsaveConfirm}
        title="Remove from Saved"
        message="Are you sure you want to remove this booking from your saved list?"
        confirmText="Remove"
        cancelText="Keep Saved"
        type="warning"
      />

      {/* Saved Bookings Modal */}
      <SavedBookingsModal
        isOpen={showSavedBookingsModal}
        onClose={() => setShowSavedBookingsModal(false)}
        onLoad={handleLoadSavedBooking}
      />
    </div>
  );
}
