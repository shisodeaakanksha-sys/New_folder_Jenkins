import MainLayout from "../layouts/MainLayout";
import MovieRow from "../components/MovieRow";

const favorites = [
  {
    id: 1,
    title: "Inception",
    image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
];

const Favorites = () => {
  return (
    <MainLayout>
      <MovieRow
        title="Your Favorites"
        movies={favorites}
      />
    </MainLayout>
  );
};

export default Favorites;
