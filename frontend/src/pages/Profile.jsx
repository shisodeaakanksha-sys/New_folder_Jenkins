import MainLayout from "../layouts/MainLayout";

import ProfileCard from "../components/dashboard/ProfileCard";
import ProfileStats from "../components/dashboard/ProfileStats";
import FavoriteGenres from "../components/dashboard/FavoriteGenres";
import RecentActivity from "../components/dashboard/RecentActivity";

const Profile = () => {
  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl py-12">

        <ProfileCard />

        <ProfileStats />

        <FavoriteGenres />

        <RecentActivity />

      </div>
    </MainLayout>
  );
};

export default Profile;
