import React, { useReducer } from "react";
import BookingForm from "./BookingForm";

export const updateTimes = (state, action) => {
  if (action.type === "UPDATE_TIMES") return initializeTimes();
  return state;
};

export const initializeTimes = () => {
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

const Main = () => {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  return (
    <main>
      <h1>Reserve a Table</h1>
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
    </main>
  );
};
export default Main;