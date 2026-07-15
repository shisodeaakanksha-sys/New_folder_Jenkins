import { FaPlay, FaInfoCircle } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      className="relative h-[75vh] rounded-xl overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://image.tmdb.org/t/p/original/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      <div className="relative z-10 flex h-full items-center px-10">
        <div className="max-w-xl">
          <h1 className="text-6xl font-bold mb-6">
            The Dark Knight
          </h1>

          <p className="text-lg text-gray-300 mb-8 leading-8">
            Batman raises the stakes in his war on crime.
            With the help of Lieutenant Gordon and Harvey Dent,
            Batman sets out to dismantle the remaining criminal
            organizations that plague Gotham.
          </p>

          <div className="flex gap-4">
            <button className="flex items-center gap-2 rounded bg-white px-6 py-3 font-semibold text-black hover:bg-gray-200">
              <FaPlay />
              Play
            </button>

            <button className="flex items-center gap-2 rounded bg-gray-700/80 px-6 py-3 font-semibold hover:bg-gray-600">
              <FaInfoCircle />
              More Info
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

