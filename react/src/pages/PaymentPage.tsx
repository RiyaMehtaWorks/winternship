// pages/PaymentPage.tsx
// type Props = {
//   destination: string;
//   dates: string;
//   passengers: number;
//   resetBooking: () => void;
// };

import { useBookingStore } from "../store/bookingStore";

export function PaymentPage() {
  //   console.log("PaymentPage render");

  const destination = useBookingStore((s) => s.destination);
  const dates = useBookingStore((s) => s.date);
  const passengers = useBookingStore((s) => s.passengers);

  const resetBooking = useBookingStore((s) => s.resetBooking);

  return (
    <div>
      <h2>Payment</h2>

      <p>Destination: {destination}</p>
      <p>Dates: {dates}</p>
      <p>Passengers: {passengers}</p>

      <br />

      <button onClick={resetBooking}>Complete Booking</button>
    </div>
  );
}
