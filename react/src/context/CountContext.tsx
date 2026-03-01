import { createContext } from "react";

export type CountContextType = {
  count: number;
  increment: () => void;
};

export const CountContext = createContext<CountContextType | null>(null);
