"use client";

import React, { createContext, useContext, useReducer, ReactNode, useEffect } from "react";
import { BookingState, DaySelection } from "@/types";

interface SavedBooking {
  id: string;
  state: BookingState;
  savedAt: string;
}

interface BookingContextType {
  state: BookingState;
  setCitizenship: (citizenship: number) => void;
  setStartDate: (date: string) => void;
  setNumberOfDays: (days: number) => void;
  setDestinationCountry: (countryId: number) => void;
  setBoardType: (boardType: "FB" | "HB" | "NB") => void;
  updateDaySelection: (dayIndex: number, updates: Partial<DaySelection>) => void;
  resetBooking: () => void;
  // Save functionality
  savedBookings: SavedBooking[];
  isCurrentBookingSaved: boolean;
  saveCurrentBooking: () => void;
  unsaveCurrentBooking: () => void;
  loadSavedBooking: (id: string) => void;
  deleteSavedBooking: (id: string) => void;
  clearAllSavedBookings: () => void;
}

const initialState: BookingState = {
  citizenship: null,
  startDate: "",
  numberOfDays: 0,
  destinationCountry: null,
  boardType: null,
  dailySelections: [],
};

type BookingAction =
  | { type: "SET_CITIZENSHIP"; payload: number }
  | { type: "SET_START_DATE"; payload: string }
  | { type: "SET_NUMBER_OF_DAYS"; payload: number }
  | { type: "SET_DESTINATION_COUNTRY"; payload: number }
  | { type: "SET_BOARD_TYPE"; payload: "FB" | "HB" | "NB" }
  | { type: "UPDATE_DAY_SELECTION"; payload: { dayIndex: number; updates: Partial<DaySelection> } }
  | { type: "INITIALIZE_DAYS"; payload: DaySelection[] }
  | { type: "RESET_BOOKING" }
  | { type: "LOAD_STATE"; payload: BookingState };

function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case "SET_CITIZENSHIP":
      return { ...state, citizenship: action.payload };
    case "SET_START_DATE":
      return { ...state, startDate: action.payload };
    case "SET_NUMBER_OF_DAYS":
      return { ...state, numberOfDays: action.payload };
    case "SET_DESTINATION_COUNTRY":
      return { ...state, destinationCountry: action.payload };
    case "SET_BOARD_TYPE":
      return { ...state, boardType: action.payload };
    case "INITIALIZE_DAYS":
      return { ...state, dailySelections: action.payload };
    case "UPDATE_DAY_SELECTION":
      const updatedSelections = [...state.dailySelections];
      updatedSelections[action.payload.dayIndex] = {
        ...updatedSelections[action.payload.dayIndex],
        ...action.payload.updates,
      };
      return { ...state, dailySelections: updatedSelections };
    case "RESET_BOOKING":
      return initialState;
    case "LOAD_STATE":
      return action.payload;
    default:
      return state;
  }
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const STORAGE_KEY = "hotel-booking-state";
const SAVED_BOOKINGS_KEY = "hotel-booking-saved";

// Load state from localStorage
function loadStateFromStorage(): BookingState {
  if (typeof window === "undefined") {
    return initialState;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Validate the stored state structure
      if (parsed && typeof parsed === "object") {
        return {
          citizenship: parsed.citizenship ?? null,
          startDate: parsed.startDate ?? "",
          numberOfDays: parsed.numberOfDays ?? 0,
          destinationCountry: parsed.destinationCountry ?? null,
          boardType: parsed.boardType ?? null,
          dailySelections: Array.isArray(parsed.dailySelections) ? parsed.dailySelections : [],
        };
      }
    }
  } catch (error) {
    console.error("Error loading state from localStorage:", error);
  }

  return initialState;
}

// Load saved bookings from localStorage
function loadSavedBookings(): SavedBooking[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(SAVED_BOOKINGS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Error loading saved bookings from localStorage:", error);
  }

  return [];
}

// Generate a unique ID for bookings
function generateBookingId(state: BookingState): string {
  return `${state.destinationCountry}-${state.startDate}-${state.numberOfDays}-${Date.now()}`;
}

// Check if current booking matches a saved one
function findSavedBookingMatch(state: BookingState, savedBookings: SavedBooking[]): SavedBooking | undefined {
  return savedBookings.find((saved) =>
    saved.state.citizenship === state.citizenship &&
    saved.state.startDate === state.startDate &&
    saved.state.numberOfDays === state.numberOfDays &&
    saved.state.destinationCountry === state.destinationCountry &&
    saved.state.boardType === state.boardType &&
    JSON.stringify(saved.state.dailySelections) === JSON.stringify(state.dailySelections)
  );
}

export function BookingProvider({ children }: { children: ReactNode }) {
  // Start with a pure initial state so SSR and first client render match
  const [state, dispatch] = useReducer(bookingReducer, initialState);
  const [savedBookings, setSavedBookings] = React.useState<SavedBooking[]>([]);

  // Check if current booking is saved
  const isCurrentBookingSaved = React.useMemo(() => {
    return !!findSavedBookingMatch(state, savedBookings);
  }, [state, savedBookings]);

  // Hydrate main booking state from localStorage on client after mount
  useEffect(() => {
    const storedState = loadStateFromStorage();
    dispatch({ type: "LOAD_STATE", payload: storedState });
  }, []);

  // Hydrate saved bookings from localStorage on client after mount
  useEffect(() => {
    const storedSaved = loadSavedBookings();
    setSavedBookings(storedSaved);
  }, []);

  const setCitizenship = (citizenship: number) => {
    dispatch({ type: "SET_CITIZENSHIP", payload: citizenship });
  };

  const setStartDate = (date: string) => {
    dispatch({ type: "SET_START_DATE", payload: date });
  };

  const setNumberOfDays = (days: number) => {
    dispatch({ type: "SET_NUMBER_OF_DAYS", payload: days });
  };

  const setDestinationCountry = (countryId: number) => {
    dispatch({ type: "SET_DESTINATION_COUNTRY", payload: countryId });
  };

  const setBoardType = (boardType: "FB" | "HB" | "NB") => {
    dispatch({ type: "SET_BOARD_TYPE", payload: boardType });
    // Reset meal selections when board type changes
    if (state.dailySelections.length > 0) {
      const resetSelections = state.dailySelections.map((selection) => ({
        ...selection,
        lunchId: null,
        dinnerId: null,
      }));
      dispatch({ type: "INITIALIZE_DAYS", payload: resetSelections });
    }
  };

  const updateDaySelection = (dayIndex: number, updates: Partial<DaySelection>) => {
    dispatch({ type: "UPDATE_DAY_SELECTION", payload: { dayIndex, updates } });
  };

  const resetBooking = () => {
    dispatch({ type: "RESET_BOOKING" });
    // Clear localStorage when resetting
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
      // Also clear the current step
      localStorage.removeItem("hotel-booking-current-step");
    }
  };

  // Save current booking
  const saveCurrentBooking = () => {
    if (!state.citizenship || !state.startDate || !state.numberOfDays || !state.destinationCountry) {
      return; // Don't save incomplete bookings
    }

    const existingMatch = findSavedBookingMatch(state, savedBookings);
    if (existingMatch) {
      return; // Already saved
    }

    const newBooking: SavedBooking = {
      id: generateBookingId(state),
      state: { ...state },
      savedAt: new Date().toISOString(),
    };

    const updatedSavedBookings = [...savedBookings, newBooking];
    setSavedBookings(updatedSavedBookings);

    if (typeof window !== "undefined") {
      localStorage.setItem(SAVED_BOOKINGS_KEY, JSON.stringify(updatedSavedBookings));
    }
  };

  // Unsave current booking
  const unsaveCurrentBooking = () => {
    const matchedBooking = findSavedBookingMatch(state, savedBookings);
    if (!matchedBooking) return;

    const updatedSavedBookings = savedBookings.filter((b) => b.id !== matchedBooking.id);
    setSavedBookings(updatedSavedBookings);

    if (typeof window !== "undefined") {
      localStorage.setItem(SAVED_BOOKINGS_KEY, JSON.stringify(updatedSavedBookings));
    }
  };

  // Load a saved booking
  const loadSavedBooking = (id: string) => {
    const booking = savedBookings.find((b) => b.id === id);
    if (booking) {
      dispatch({ type: "LOAD_STATE", payload: booking.state });
    }
  };

  // Delete a saved booking by id
  const deleteSavedBooking = (id: string) => {
    const updatedSavedBookings = savedBookings.filter((b) => b.id !== id);
    setSavedBookings(updatedSavedBookings);

    if (typeof window !== "undefined") {
      localStorage.setItem(SAVED_BOOKINGS_KEY, JSON.stringify(updatedSavedBookings));
    }
  };

  // Clear all saved bookings
  const clearAllSavedBookings = () => {
    setSavedBookings([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem(SAVED_BOOKINGS_KEY);
    }
  };

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (error) {
        console.error("Error saving state to localStorage:", error);
      }
    }
  }, [state]);

  React.useEffect(() => {
    if (state.startDate && state.numberOfDays > 0) {
      const selections: DaySelection[] = [];
      const startDate = new Date(state.startDate);

      for (let i = 0; i < state.numberOfDays; i++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + i);

        // Preserve existing selections if they exist and are still valid
        const existingSelection = state.dailySelections[i];

        selections.push({
          day: i + 1,
          date: currentDate.toISOString().split("T")[0],
          hotelId: existingSelection?.hotelId || null,
          lunchId: existingSelection?.lunchId || null,
          dinnerId: existingSelection?.dinnerId || null,
        });
      }

      const needsUpdate =
        state.dailySelections.length !== state.numberOfDays ||
        (state.dailySelections.length > 0 &&
          state.dailySelections[0]?.date !== selections[0]?.date);

      if (needsUpdate) {
        dispatch({ type: "INITIALIZE_DAYS", payload: selections });
      }
    } else if (state.numberOfDays === 0) {
      dispatch({ type: "INITIALIZE_DAYS", payload: [] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.startDate, state.numberOfDays]);

  return (
    <BookingContext.Provider
      value={{
        state,
        setCitizenship,
        setStartDate,
        setNumberOfDays,
        setDestinationCountry,
        setBoardType,
        updateDaySelection,
        resetBooking,
        savedBookings,
        isCurrentBookingSaved,
        saveCurrentBooking,
        unsaveCurrentBooking,
        loadSavedBooking,
        deleteSavedBooking,
        clearAllSavedBookings,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
