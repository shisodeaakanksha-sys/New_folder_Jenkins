const CastList = () => {
  const cast = [
    "Christian Bale",
    "Heath Ledger",
    "Aaron Eckhart",
    "Michael Caine",
    "Gary Oldman",
  ];

  return (
    <section className="mt-20">
      <h2 className="mb-6 text-3xl font-bold">Cast</h2>

      <div className="flex flex-wrap gap-4">
        {cast.map((actor) => (
          <span
            key={actor}
            className="rounded bg-gray-800 px-4 py-2"
          >
            {actor}
          </span>
        ))}
      </div>
    </section>
  );
};

export default CastList;
