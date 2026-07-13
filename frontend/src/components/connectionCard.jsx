import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router";
import axios from "axios";
import {BASE_URL} from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeConnection } from "../utils/connectionSlice";
import toast from "react-hot-toast";

const ConnectionCard = ({ user }) => {
  const dispatch=useDispatch();
  const handleRemoveConnection = async () => {
  try {

    await axios.delete(
      `${BASE_URL}/connection/${user._id}`,
      {
        withCredentials: true,
      }
    );

    dispatch(removeConnection(user._id));

    toast.success(
      "Connection removed"
    );
  } catch (err) {
    toast.error(
      err?.response?.data?.message
    );
  }
};


  return (
    <div className="bg-[#0f172a] border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition">

      <div className="flex items-center gap-4">

        <img
          src={
            user?.photoUrl ||
            "https://cdn-icons-png.flaticon.com/512/1144/1144760.png"
          }
          alt="profile"
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>
          <h2 className="text-lg font-semibold text-white">
            {user?.firstName} {user?.lastName}
          </h2>

          <p className="text-sm text-slate-400">
            {user?.role || "Developer"}
          </p>

          <p className="text-xs text-slate-500">
            {user?.location}
          </p>
        </div>

      </div>

      <p className="text-slate-300 text-sm mt-4 line-clamp-2">
        {user?.about}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">

        {user?.skills?.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="badge badge-outline"
          >
            {skill}
          </span>
        ))}

      </div>

<div className="mt-5">

  <div className="flex gap-3 mb-4">

    {user?.github && (
      <a
        href={user.github}
        target="_blank"
        rel="noreferrer"
        className="text-slate-400 hover:text-white transition"
      >
        <FaGithub size={20} />
      </a>
    )}

    {user?.linkedin && (
      <a
        href={user.linkedin}
        target="_blank"
        rel="noreferrer"
        className="text-slate-400 hover:text-white transition"
      >
        <FaLinkedin size={20} />
      </a>
    )}

  </div>

  <div className="flex gap-3">

    <Link
      to={`/chat/${user._id}`}
      className="btn btn-sm btn-outline flex-1"
    >
      Chat
    </Link>

    <button
      className="btn btn-sm btn-outline btn-error flex-1"
      onClick={handleRemoveConnection}
    >
      Remove
    </button>

  </div>

</div>

    </div>
  );
};

export default ConnectionCard;