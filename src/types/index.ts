export interface Country {
  id: number;
  name: string;
}

export interface Hotel {
  id: number;
  name: string;
  price: number;
}

export interface BoardType {
  code: "FB" | "HB" | "NB";
  name: string;
}

export interface Meal {
  id: number;
  name: string;
  price: number;
}

export interface MealsByCountry {
  [countryName: string]: {
    dinner: Meal[];
    lunch: Meal[];
  };
}

export interface HotelsByCountry {
  [countryName: string]: Hotel[];
}

export interface DaySelection {
  day: number;
  date: string;
  hotelId: number | null;
  lunchId: number | null;
  dinnerId: number | null;
}

export interface BookingState {
  citizenship: number | null;
  startDate: string;
  numberOfDays: number;
  destinationCountry: number | null;
  boardType: "FB" | "HB" | "NB" | null;
  dailySelections: DaySelection[];
}

