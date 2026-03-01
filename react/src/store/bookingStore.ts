import { create } from "zustand";

type BookingStore = {
  destination: string;
  date: string;
  passengers: number;
  currentStep: "search" | "flights" | "payment";

  setDestination: (d: string) => void;
  setDate: (d: string) => void;
  setPassengers: () => void;
  nextStep: () => void;
};
export const useBookingStore = create<BookingStore>((set) => ({
  destination: "",
  date: "",
  passengers: 1,
  currentStep: "search",

  setDestination: (d) => set({ destination: d }),
  setDate: (d) => set({ date: d }),

  setPassengers: () =>
    set((state) => ({
      passengers: state.passengers + 1,
    })),

  nextStep: () =>
    set((state) => ({
      currentStep:
        state.currentStep === "search"
          ? "flights"
          : state.currentStep === "flights"
            ? "payment"
            : "payment",
    })),
}));
