import { Link, useLocation } from "react-router-dom";

function PageNotFound() {
  const location = useLocation();

  return (
    <div className="min-h-[60vh] flex items-center justify-center animate-fade-in">
      <div className="text-center space-y-6 max-w-lg">
        <div className="text-8xl mb-4">🤔</div>

        <h1 className="text-6xl font-bold text-gray-800">404</h1>

        <h2 className="text-2xl font-semibold text-gray-600">Page Not Found</h2>

        <p className="text-gray-500 text-lg">
          Sorry, the page{" "}
          <code className="bg-gray-200 px-2 py-1 rounded text-red-600">
            {location.pathname}
          </code>{" "}
          doesn't exist.
        </p>

        <div className="pt-4">
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 hover:shadow-lg hover:scale-105 transition-all"
          >
            ← Go Back Home
          </Link>
        </div>

        <div className="pt-8 text-sm text-gray-400">
          <p>Try navigating using the navbar above!</p>
        </div>
      </div>
    </div>
  );
}

export default PageNotFound;
