import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Sidebar = ({ open, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60"
          onClick={onClose}
        />
      )}

      <motion.div
        initial={{ x: -300 }}
        animate={{ x: open ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 z-50 h-full w-72 bg-[#141414] p-8 shadow-xl"
      >
        <h1 className="mb-10 text-3xl font-bold text-red-600">
          NETFLIX
        </h1>

        <nav className="flex flex-col gap-6 text-lg">

          <Link to="/" onClick={onClose}>Home</Link>

          <Link to="/movies" onClick={onClose}>Movies</Link>

          <Link to="/search" onClick={onClose}>Search</Link>

          <Link to="/favorites" onClick={onClose}>Favorites</Link>

          <Link to="/watchlist" onClick={onClose}>Watchlist</Link>

          <Link to="/profile" onClick={onClose}>Profile</Link>

          <Link to="/login" onClick={onClose}>Login</Link>

          <Link to="/register" onClick={onClose}>Sign Up</Link>

        </nav>
      </motion.div>
    </>
  );
};

export default Sidebar;
