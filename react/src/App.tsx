import { useState } from "react";
import RestaurantList from "./components/RestaurantList";

const restaurants = [
  { id: 1, name: "Res 1", price: 200, rating: 4.5 },
  { id: 2, name: "Res 2", price: 250, rating: 4.0 },
  { id: 3, name: "Res 3", price: 300, rating: 3.5 },
  { id: 4, name: "Res 4", price: 350, rating: 3.0 },
];
function App() {
  const [dark, setDark] = useState(false);
  const [filters] = useState({ price: 200, rating: 3.5 });
  return (
    <div
      style={{
        background: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#000",
      }}
    >
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>

      <RestaurantList
        restaurants={restaurants}
        filters={filters}
        // filters={{ price: 300, rating: 3.5 }}
      />
    </div>
  );
}

export default App;
