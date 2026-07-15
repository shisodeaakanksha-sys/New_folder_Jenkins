import MainLayout from "../layouts/MainLayout";

const Movies = () => {
  return (
    <MainLayout>
      <div className="py-20">
        <h1 className="text-5xl font-bold">Movies</h1>
        <p className="mt-4 text-gray-400">
          This page will display all movies.
        </p>
      </div>
    </MainLayout>
  );
};

export default Movies;
