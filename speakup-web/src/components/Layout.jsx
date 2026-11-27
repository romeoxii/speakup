import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Layout({ children }) {
  const { user, isHr, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    navigate("/login");
  };

  const myConcernsActive =
    location.pathname === "/" || location.pathname.startsWith("/concerns");
  const hrActive = location.pathname.startsWith("/hr");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link
            to={isHr ? "/hr" : "/"}
            className="text-xl font-bold text-indigo-600"
          >
            SpeakUP
          </Link>
          <span className="text-sm font-medium text-gray-700">
            Hello, {user?.name}
          </span>
          <div className="flex items-center gap-4">
            {isHr ? (
              <Link
                to="/hr"
                className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
                  hrActive
                    ? "text-indigo-600 border-indigo-600"
                    : "text-gray-600 border-transparent hover:text-gray-900"
                }`}
              >
                HR Dashboard
              </Link>
            ) : (
              <Link
                to="/"
                className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
                  myConcernsActive
                    ? "text-indigo-600 border-indigo-600"
                    : "text-gray-600 border-transparent hover:text-gray-900"
                }`}
              >
                My Concerns
              </Link>
            )}
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="text-sm px-3 py-1.5 rounded-md border border-red-700 bg-red-300 text-black hover:bg-red-300/80 cursor-pointer disabled:opacity-50 min-w-[90px] transition-colors"
            >
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
