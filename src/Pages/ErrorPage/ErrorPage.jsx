
import { FaExclamationTriangle } from "react-icons/fa";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-500 px-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-10 text-center max-w-md w-full text-white">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <FaExclamationTriangle className="text-yellow-300 text-6xl" />
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold mb-4">404</h1>

        {/* Message */}
        <p className="text-lg mb-6 text-gray-200">
          Oops! The page you're looking for doesn't exist.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block bg-white text-indigo-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-200 transition duration-300"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;