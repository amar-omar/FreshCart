import { createContext, useState } from "react";

export let CounterContext = createContext();

//React Component....
export default function CounterContextProvider(props) {
  const [Counter, setCounter] = useState(0);
  const [UserName, setUserName] = useState("");

  function ChangeCounter() {
    setCounter(Math.random());
  }
  function ChangeUserName() {
    setUserName("CR7 is the best  , and ManU is the best team in the world");
  }

  return (
    <>
      <CounterContext.Provider
        value={{ Counter, UserName, ChangeCounter, ChangeUserName }}
      >
        {props.children}
      </CounterContext.Provider>
    </>
  );
}
