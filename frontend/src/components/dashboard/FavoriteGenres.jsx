const genres = [
  "Action",
  "Drama",
  "Comedy",
  "Sci-Fi",
  "Crime",
];

const FavoriteGenres = () => {
  return (
    <div className="mt-8">
      <h2 className="mb-4 text-2xl font-bold">
        Favorite Genres
      </h2>

      <div className="flex flex-wrap gap-3">
        {genres.map((genre) => (
          <span
            key={genre}
            className="rounded-full bg-red-600 px-4 py-2"
          >
            {genre}
          </span>
        ))}
      </div>
    </div>
  );
};

export default FavoriteGenres;
