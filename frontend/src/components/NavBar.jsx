import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { useNavigate } from "react-router";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/UserSlice";
import { Link } from "react-router";

const NavBar=()=>{
     const navigate = useNavigate();
     const dispatch = useDispatch();

const handleLogout = async () => {
  try {
    await axios.post(
      BASE_URL+"/logout",
      {},
      { withCredentials: true }
    );

    dispatch(removeUser());
    navigate("/login");
  } catch (err) {
    console.log(err);
  }
};

    const user=useSelector(store=>store.user);


return (
  <div className="navbar bg-[#0f172a] border-b border-slate-700 px-4 md:px-8">

    <div className="flex-1">
      <Link
        to="/feed"
        className="text-2xl font-bold text-white hover:text-blue-400 transition"
      >
        DevMeets
      </Link>
    </div>

    <div className="flex items-center gap-3">

      <div className="hidden md:flex items-center gap-4 mr-4">

        <Link
          to="/feed"
          className="text-slate-300 hover:text-white transition"
        >
          Feed
        </Link>

        <Link
          to="/connections"
          className="text-slate-300 hover:text-white transition"
        >
          Connections
        </Link>

        <Link
          to="/requests"
          className="text-slate-300 hover:text-white transition"
        >
          Requests
        </Link>

      </div>

      <div className="dropdown dropdown-end">

        <div
          tabIndex={0}
          role="button"
          className="avatar cursor-pointer"
        >
          <div className="w-11 rounded-full ring ring-blue-500 ring-offset-2 ring-offset-[#0f172a]">

            <img
              src={
                user?.photoUrl ||
                "https://cdn-icons-png.flaticon.com/512/1144/1144760.png"
              }
              alt="Profile"
            />

          </div>
        </div>

        <ul
          tabIndex={0}
          className="
          menu menu-sm
          dropdown-content
          mt-3
          w-56
          rounded-2xl
          bg-[#0f172a]
          border
          border-slate-700
          shadow-xl
          z-50
          "
        >

          <li className="menu-title">
            <span>
              {user?.firstName || "Developer"}
            </span>
          </li>

          <li>
            <Link to="/profile">
              Profile
            </Link>
          </li>

          <li>
            <Link to="/feed">
              Feed
            </Link>
          </li>

          <li>
            <Link to="/connections">
              Connections
            </Link>
          </li>

          <li>
            <Link to="/requests">
              Requests
            </Link>
          </li>

          <li>
            <button
              onClick={handleLogout}
              className="text-red-400"
            >
              Logout
            </button>
          </li>

        </ul>

      </div>

    </div>

  </div>
);
};
export default NavBar;