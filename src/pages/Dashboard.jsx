import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { Outlet, Link } from "react-router-dom";

export default function Dashboard() {
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h1 className="text-xl font-bold mb-6">Admin Panel</h1>

        <nav className="flex-1 space-y-2">
          <Link
            to="/products"
            className={`block px-4 py-2 rounded transition ${
              location.pathname === "/products"
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            Products
          </Link>
        </nav>

        <button
          onClick={() => dispatch(logout())}
          className="mt-10 text-sm bg-red-500 px-4 py-2 rounded"
        >
          Logout
        </button>
      </aside>

      {/* Content */}
      <main className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </main>
    </div>
  );
}
