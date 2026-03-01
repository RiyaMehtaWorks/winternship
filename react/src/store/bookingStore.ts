import { create } from "zustand";
import { devtools } from "zustand/middleware";

type BookingStore = {
  destination: string;
  date: string;
  passengers: number;
  currentStep: "search" | "flights" | "payment";

  setDestination: (d: string) => void;
  setDate: (d: string) => void;
  setPassengers: () => void;
  nextStep: () => void;

  resetBooking: () => void;
};
export const useBookingStore = create<BookingStore>()(
  devtools(
    (set) => ({
      destination: "",
      date: "",
      passengers: 1,
      currentStep: "search",

      setDestination: (d) =>
        set({ destination: d }, false, "booking/setDestination"),

      setDate: (d) => set({ date: d }, false, "booking/setDate"),

      setPassengers: () =>
        set(
          (state) => ({
            passengers: state.passengers + 1,
          }),
          false,
          "booking/setPassengers",
        ),

      nextStep: () =>
        set(
          (state) => ({
            currentStep: state.currentStep === "search" ? "flights" : "payment",
          }),
          false,
          "booking/nextStep",
        ),

      resetBooking: () =>
        set(
          {
            destination: "",
            date: "",
            passengers: 1,
            currentStep: "search",
          },
          false,
          "booking/resetBooking",
        ),
    }),
    {
      name: "BookingStore", //  THIS IS IMPORTANT
      enabled: true, //  Force enable
    },
  ),
);
// export const useBookingStore = create<BookingStore>((set) => ({
//   destination: "",
//   date: "",
//   passengers: 1,
//   currentStep: "search",

//   setDestination: (d) => set({ destination: d }),
//   setDate: (d) => set({ date: d }),

//   setPassengers: () =>
//     set((state) => ({
//       passengers: state.passengers + 1,
//     })),

//   nextStep: () =>
//     set((state) => ({
//       currentStep:
//         state.currentStep === "search"
//           ? "flights"
//           : state.currentStep === "flights"
//             ? "payment"
//             : "payment",
//     })),

//   resetBooking: () =>
//     set({
//       destination: "",
//       date: "",
//       passengers: 1,
//       currentStep: "search",
//     }),
// }));
