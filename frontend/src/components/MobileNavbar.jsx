import { FaBars } from "react-icons/fa";

const MobileNavbar = ({ onMenuClick }) => {
  return (
    <div className="flex items-center justify-between bg-black px-6 py-4 md:hidden">
      <h1 className="text-3xl font-bold text-red-600">
        NETFLIX
      </h1>

      <button onClick={onMenuClick}>
        <FaBars className="text-2xl text-white" />
      </button>
    </div>
  );
};

export default MobileNavbar;
