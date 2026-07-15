import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import SearchBar from "../components/SearchBar";
import MovieRow from "../components/MovieRow";

const sampleMovies = [
  {
    id: 1,
    title: "Inception",
    image:
      "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    image:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 3,
    title: "The Dark Knight",
    image:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
];

const Search = () => {
  const [query, setQuery] = useState("");

  const filteredMovies = sampleMovies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="py-10">
        <SearchBar
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="mt-8">
          <MovieRow
            title="Search Results"
            movies={filteredMovies}
          />
        </div>
      </div>
    </MainLayout>
  );
};

export default Search;
