// Context/userContext.js
"use client";
import { createContext, useState } from "react";

export const userContext = createContext();

export default function UserContextProvider({ children }) {
  const [userLogin, setUserLogin] = useState(null);

  return (
    <userContext.Provider value={{ userLogin, setUserLogin }}>
      {children}
    </userContext.Provider>
  );
}