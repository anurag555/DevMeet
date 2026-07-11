import { FaGithub, FaLinkedin } from "react-icons/fa";

const ConnectionCard = ({ user }) => {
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

      <div className="flex items-center justify-between mt-5">

        <div className="flex gap-3">

          {user?.github && (
            <a
              href={user.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white"
            >
              <FaGithub size={20} />
            </a>
          )}

          {user?.linkedin && (
            <a
              href={user.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white"
            >
              <FaLinkedin size={20} />
            </a>
          )}

        </div>

        <button className="btn btn-sm btn-outline">
          View Profile
        </button>

      </div>

    </div>
  );
};

export default ConnectionCard;