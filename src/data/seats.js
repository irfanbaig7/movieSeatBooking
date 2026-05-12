export const seats = [
    {
        row: "A",
        seats: Array.from({ length: 8 }, (_, i) => ({
            id: `A${i + 1}`,
            price: 300,
            occupied: Math.random() > 0.7,
        })),
    },

    {
        row: "B",
        seats: Array.from({ length: 8 }, (_, i) => ({
            id: `B${i + 1}`,
            price: 450,
            occupied: Math.random() > 0.7,
        })),
    },

    {
        row: "C",
        seats: Array.from({ length: 8 }, (_, i) => ({
            id: `C${i + 1}`,
            price: 600,
            occupied: Math.random() > 0.7,
        })),
    },
];