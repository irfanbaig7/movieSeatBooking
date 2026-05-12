import { useState } from "react";
import { seats } from "./data/seats";

import SeatGrid from "./components/SeatGrid";
import BookingSidebar from "./components/BookingSidebar";
import Legend from "./components/Legend";
import SuccessModal from "./components/SuccessModal";

function App() {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const total = selectedSeats.reduce(
    (acc, seat) => acc + seat.price,
    0
  );

  return (
    <div
      className="
        min-h-screen
        bg-black
        text-white
        px-4
        py-10
      "
    >
      <div className="max-w-7xl mx-auto">
        <h1
          className="
            text-4xl md:text-6xl
            font-black
            text-center
            mb-4
          "
        >
          CINEMA EXPERIENCE
        </h1>

        <p className="text-center text-zinc-400 mb-16">
          Select your premium seats
        </p>

        <div className="relative mb-24">
          <div
            className="
      h-6
      w-full
      rounded-t-full
      bg-gradient-to-r
      from-purple-500
      via-pink-500
      to-cyan-400
      shadow-[0_0_80px_rgba(168,85,247,0.8)]
    "
          />

          <div
            className="
      absolute
      inset-0
      blur-3xl
      opacity-50
      bg-gradient-to-r
      from-purple-500
      via-pink-500
      to-cyan-400
    "
          />

          <p
            className="
      text-center
      text-zinc-400
      mt-6
      tracking-[8px]
      text-sm
    "
          >
            SCREEN THIS WAY
          </p>
        </div>

        <div
          className="
            flex flex-col lg:flex-row
            gap-10
            items-start
            justify-center
          "
        >
          <div className="flex-1">

            <Legend />

            <SeatGrid
              seatsData={seats}
              selectedSeats={selectedSeats}
              setSelectedSeats={setSelectedSeats}
            />
          </div>

          <BookingSidebar
            selectedSeats={selectedSeats}
            total={total}
            setShowSuccess={setShowSuccess}
          />        </div>
      </div>
      {showSuccess && (
        <SuccessModal
          selectedSeats={selectedSeats}
          total={total}
          setShowSuccess={setShowSuccess}
        />
      )}


    </div>
  );
}

export default App;