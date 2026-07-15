const ProfileCard = () => {
  return (
    <div className="rounded-xl bg-[#1c1c1c] p-8 shadow-lg">
      <div className="flex flex-col items-center">

        <img
          src="https://ui-avatars.com/api/?name=Netflix+User&background=E50914&color=fff&size=200"
          alt="Profile"
          className="h-32 w-32 rounded-full"
        />

        <h2 className="mt-5 text-3xl font-bold">
          Netflix User
        </h2>

        <p className="text-gray-400">
          user@example.com
        </p>

      </div>
    </div>
  );
};

export default ProfileCard;
