const Legend = () => {
  return (
    <div
      className="
        flex flex-wrap
        items-center
        justify-center
        gap-6
        mb-10
      "
    >
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded bg-zinc-800 border border-zinc-700" />
        <span className="text-sm text-zinc-400">
          Occupied
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded bg-green-500" />
        <span className="text-sm text-zinc-400">
          Selected
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded bg-purple-500" />
        <span className="text-sm text-zinc-400">
          Available
        </span>
      </div>
    </div>
  );
};

export default Legend;