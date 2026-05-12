const BookingSidebar = ({ selectedSeats,
  total,
  setShowSuccess, }) => {




  return (
    <div
      className="
        w-full lg:w-[320px]
        bg-white/5
        border border-white/10
        backdrop-blur-xl
        rounded-3xl
        p-6
        h-fit
      "
    >
      <h2 className="text-2xl font-bold mb-6">
        Booking Summary
      </h2>

      <div className="space-y-4">
        {selectedSeats.length === 0 ? (
          <p className="text-zinc-400">
            No seats selected
          </p>
        ) : (
          selectedSeats.map((seat) => (
            <div
              key={seat.id}
              className="
                flex justify-between items-center
                bg-white/5
                p-3 rounded-xl
              "
            >
              <span>{seat.id}</span>
              <span>₹{seat.price}</span>
            </div>
          ))
        )}
      </div>

      <div className="mt-8 border-t border-white/10 pt-4">
        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        <button
          className="
            mt-6
            w-full
            py-3
            rounded-2xl
            bg-linear-to-r
            from-purple-500
            to-pink-500
            font-semibold
            hover:scale-[1.02]
            transition
          "
          onClick={() => {
            if (selectedSeats.length === 0) return;

            setShowSuccess(true);
          }}
        >
          Proceed Booking
        </button>
      </div>
    </div>
  );
};

export default BookingSidebar;