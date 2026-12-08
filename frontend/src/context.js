import { createContext } from "react";

export const MultiContext = createContext();

export default function MultiProvider({ children }) {
  const contextValue = {};

  return (
    <MultiContext.Provider value={contextValue}>
      {children}
    </MultiContext.Provider>
  );
}
