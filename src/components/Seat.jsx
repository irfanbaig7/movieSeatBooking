import { motion } from "framer-motion";

const Seat = ({ seat, selectedSeats, setSelectedSeats }) => {
    const isSelected = selectedSeats.some((s) => s.id === seat.id);

    const handleSelect = () => {
        if (seat.occupied) return;

        if (isSelected) {
            setSelectedSeats((prev) =>
                prev.filter((s) => s.id !== seat.id)
            );
        } else {
            if (selectedSeats.length >= 5) return;

            setSelectedSeats((prev) => [...prev, seat]);
        }
    };

    return (
        <motion.button
            whileHover={{
                scale: seat.occupied ? 1 : 1.15,
            }}
            whileTap={{
                scale: 0.9,
            }}
            onClick={handleSelect}
            className={`
        w-10 h-10 md:w-12 md:h-12
        rounded-t-2xl rounded-b-md
        border
        transition-all duration-300
        relative

        ${seat.occupied
                    ? "bg-zinc-800 border-zinc-700 cursor-not-allowed opacity-40"
                    : isSelected
                        ? "bg-green-500 border-green-300 shadow-[0_0_20px_rgba(34,197,94,0.8)]"
                        : "bg-zinc-900 border-zinc-600 hover:bg-purple-500 hover:border-purple-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.8)]"
                }
      `}
        >
            <span className="text-[10px] md:text-xs font-bold">
                {seat.id}
            </span>
        </motion.button>
    );
};

export default Seat;