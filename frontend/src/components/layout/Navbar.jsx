import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");

    toast.success("Logged out successfully");

    navigate("/");
  };

  return (
    <div className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-8">
      <h1 className="text-xl font-bold text-cyan-400">
        Project Management Portal
      </h1>

      <button
        onClick={handleLogout}
        className="bg-gray-800 hover:bg-red-600 border border-gray-700 px-5 py-2 rounded-lg text-white transition duration-300"
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;