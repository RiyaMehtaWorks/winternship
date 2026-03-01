import { useState } from "react";
import { CountContext } from "./CountContext";
import type { ReactNode } from "react";
type Props = {
  children: ReactNode;
};

export const CountProvider = ({ children }: Props) => {
  const [count, setCount] = useState<number>(0);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <CountContext.Provider value={{ count, increment }}>
      {children}
    </CountContext.Provider>
  );
};
