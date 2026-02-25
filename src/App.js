import React, { useReducer } from "react";
import "./App.css";
import BookingForm from "./BookingForm";
import logo from "./assets/Asset 9@4x.png"
import hero from "./assets/lemon-dessert.png"
import footerLogo from "./assets/Asset 18@4x.png"

export const initializeTimes = () => ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
export const updateTimes = (state, action) => action.type === "UPDATE" ? initializeTimes() : state;

function App() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  return (
    <div className="container">
      <header role="banner">
        <nav>
          <img src={logo} alt="Little Lemon Logo" className="logo" />
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Menu</li>
            <li>Reservations</li>
          </ul>
        </nav>
      </header>

      {/* Hero Section - Home Page Part */}
      <section className="hero">
        <div className="hero-content">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
          <button className="reserve-btn">Reserve a Table</button>
        </div>
        <div className="hero-image">
          <img src={hero} alt="Mediterranean food" />
        </div>
      </section>

      {/* Booking Section */}
      <main id="reservations">
        <section className="booking-section">
          <h2>Table Reservations</h2>
          <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
        </section>
      </main>

      <footer role="contentinfo">
        <div className="footer-content">
          {/* <img src={footerLogo} alt="Little Lemon" /> */}
          <p>© 2026 Little Lemon Restaurant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;