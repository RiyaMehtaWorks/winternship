import { useContext } from "react";
import { CountContext } from "./CountContext";

export const useCount = () => {
  const context = useContext(CountContext);

  if (!context) {
    throw new Error("useCount must be used inside CountProvider");
  }

  return context;
};
