const MovieHero = ({ backdrop }) => {
  return (
    <div
      className="relative h-[60vh] rounded-xl bg-cover bg-center"
      style={{
        backgroundImage: `url(${backdrop})`,
      }}
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-[#141414] via-black/60 to-transparent" />
    </div>
  );
};

export default MovieHero;
