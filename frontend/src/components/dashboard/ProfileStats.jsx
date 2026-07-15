const ProfileStats = () => {
  const stats = [
    { label: "Favorites", value: 18 },
    { label: "Watchlist", value: 12 },
    { label: "Movies Watched", value: 54 },
  ];

  return (
    <div className="mt-8 grid grid-cols-3 gap-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-lg bg-[#222] p-6 text-center"
        >
          <h3 className="text-3xl font-bold text-red-500">
            {item.value}
          </h3>

          <p className="mt-2 text-gray-400">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProfileStats;
