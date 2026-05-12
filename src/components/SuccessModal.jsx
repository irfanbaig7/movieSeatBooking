import Confetti from "react-confetti";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const SuccessModal = ({
    selectedSeats,
    total,
    setShowSuccess,
}) => {
    return (
        <div
            className="
        fixed inset-0
        bg-black/70
        backdrop-blur-md
        flex items-center justify-center
        z-50
        px-4
      "
        >
            <Confetti />

            <motion.div
                initial={{
                    scale: 0.7,
                    opacity: 0,
                }}
                animate={{
                    scale: 1,
                    opacity: 1,
                }}
                className="
          bg-zinc-950
          border border-white/10
          rounded-3xl
          p-8
          w-full
          max-w-md
          text-center
          shadow-[0_0_50px_rgba(168,85,247,0.4)]
        "
            >
                <FaCheckCircle
                    className="
            text-green-500
            text-7xl
            mx-auto
            mb-6
          "
                />

                <h2 className="text-4xl font-black mb-3">
                    BOOKED 🎉
                </h2>

                <p className="text-zinc-400 mb-8">
                    Your seats have been reserved successfully.
                </p>

                <div className="space-y-3 mb-8">
                    {selectedSeats.map((seat) => (
                        <div
                            key={seat.id}
                            className="
                flex justify-between
                bg-white/5
                rounded-xl
                p-3
              "
                        >
                            <span>{seat.id}</span>
                            <span>₹{seat.price}</span>
                        </div>
                    ))}
                </div>

                <div
                    className="
            text-2xl
            font-bold
            mb-8
          "
                >
                    Total: ₹{total}
                </div>

                <button
                    onClick={() => setShowSuccess(false)}
                    className="
            w-full
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-purple-500
            to-pink-500
            font-bold
          "
                >
                    Close
                </button>
            </motion.div>
        </div>
    );
};

export default SuccessModal;