// pages/SearchPage.tsx
// type Props = {
//   destination: string;
//   dates: string;
//   passengers: number;
//   setDestination: (d: string) => void;
//   setDates: (d: string) => void;
//   setPassengers: React.Dispatch<React.SetStateAction<number>>;
//   nextStep: () => void;
// };
import { useBookingStore } from "../store/bookingStore";

function SearchPage() {
  const destination = useBookingStore((s) => s.destination);
  const setDestination = useBookingStore((s) => s.setDestination);

  const date = useBookingStore((s) => s.date);
  const setDate = useBookingStore((s) => s.setDate);

  const passengers = useBookingStore((s) => s.passengers);
  const setPassengers = useBookingStore((s) => s.setPassengers);

  const nextStep = useBookingStore((s) => s.nextStep);

  return (
    <div>
      <h2>Search Flights</h2>

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Dates"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br />
      <br />

      <p>Passengers: {passengers}</p>
      <button onClick={() => setPassengers()}>Add Passenger</button>

      <br />
      <br />

      <button onClick={nextStep}>Search Flights</button>
    </div>
  );
}

export default SearchPage;
