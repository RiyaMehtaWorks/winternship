// pages/FlightPage.tsx
import FlightList from "../components/FlightList";
import { useBookingStore } from "../store/bookingStore";
// type Props = {
//   destination: string;
//   dates: string;
//   passengers: number;
//   nextStep: () => void;
// };

export function FlightPage() {
  const destination = useBookingStore((s) => s.destination);
  const dates = useBookingStore((s) => s.date);

  const passengers = useBookingStore((s) => s.passengers);

  const nextStep = useBookingStore((s) => s.nextStep);

  return (
    <div>
      <h2>Flights to {destination}</h2>
      <p>Dates: {dates}</p>
      <p>Passengers: {passengers}</p>

      <FlightList />

      <br />
      <button onClick={nextStep}>Proceed to Payment</button>
    </div>
  );
}
