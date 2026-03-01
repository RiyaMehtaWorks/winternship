// App.tsx

import SearchPage from "./pages/SearchPage";
import { FlightPage } from "./pages/FlightsPage";
import { PaymentPage } from "./pages/PaymentPage";
import { useBookingStore } from "./store/bookingStore";
function App() {
  const currentStep = useBookingStore((s) => s.currentStep);
  // const [destination, setDestination] = useState("");
  // const [dates, setDates] = useState("");
  // const [passengers, setPassengers] = useState(1);
  // const [currentStep, setCurrentStep] = useState<
  //   "search" | "flights" | "payment"
  // >("search");

  // function nextStep() {
  //   if (currentStep === "search") setCurrentStep("flights");
  //   else if (currentStep === "flights") setCurrentStep("payment");
  // }

  // function resetBooking() {
  //   setDestination("");
  //   setDates("");
  //   setPassengers(1);
  //   setCurrentStep("search");
  // }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Travel Booking App (Zustand)</h1>

      {currentStep === "search" && <SearchPage />}

      {currentStep === "flights" && <FlightPage />}

      {currentStep === "payment" && <PaymentPage />}
    </div>
  );
}

export default App;
