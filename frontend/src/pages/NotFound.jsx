import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <MainLayout>
      <div className="flex min-h-[70vh] flex-col items-center justify-center">
        <h1 className="text-8xl font-bold text-red-600">404</h1>

        <p className="mt-4 text-xl text-gray-400">
          Page Not Found
        </p>

        <Link
          to="/"
          className="mt-8 rounded bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
        >
          Go Back Home
        </Link>
      </div>
    </MainLayout>
  );
};

export default NotFound;
