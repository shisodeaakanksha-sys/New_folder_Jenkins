const GenreBadge = ({ genre }) => {
  return (
    <span className="rounded-full border border-red-500 px-3 py-1 text-sm text-red-400">
      {genre}
    </span>
  );
};

export default GenreBadge;
