import Seat from "./Seat";

const SeatGrid = ({ seatsData, selectedSeats, setSelectedSeats }) => {
  return (
    <div className="space-y-10 perspective-[1000px]">
      {seatsData.map((row) => (
        <div
          key={row.row}
          className="
            flex items-center justify-center gap-3
  even:scale-x-[0.95]
  odd:scale-x-100
          "
        >
          <div className="w-6 text-zinc-400 font-bold">
            {row.row}
          </div>

          <div className="flex gap-3">
            {row.seats.map((seat) => (
              <Seat
                key={seat.id}
                seat={seat}
                selectedSeats={selectedSeats}
                setSelectedSeats={setSelectedSeats}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SeatGrid;