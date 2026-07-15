const RatingBadge = ({ rating }) => {
  return (
    <span className="rounded bg-yellow-500 px-3 py-1 text-sm font-semibold text-black">
      ⭐ {rating}
    </span>
  );
};

export default RatingBadge;
