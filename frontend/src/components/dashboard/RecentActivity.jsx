const RecentActivity = () => {
  const movies = [
    "The Dark Knight",
    "Interstellar",
    "Inception",
    "Avengers Endgame",
  ];

  return (
    <div className="mt-8">
      <h2 className="mb-5 text-2xl font-bold">
        Recently Watched
      </h2>

      {movies.map((movie) => (
        <div
          key={movie}
          className="mb-3 rounded-lg bg-[#1c1c1c] p-4"
        >
          {movie}
        </div>
      ))}
    </div>
  );
};

export default RecentActivity;
