import axios from "axios";
import { FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {
  const dispatch=useDispatch();
  if (!user) return null;
  const handleSendRequest=async(status,userId)=>{
    try{
        await axios.post(BASE_URL+"/request/send/"+status+"/"+userId,{},{
          withCredentials:true,
        });
    }catch(err)
    {
      console.error(err);
    }
  }

  const {
    firstName,
    lastName,
    photoUrl,
    age,
    gender,
    about,
    skills = [],
    github,
    linkedin,
    _id
  } = user;
   
  return (
    <div className="w-[430px] max-w-[90vw] bg-[#0f172a] border border-slate-700 rounded-3xl overflow-hidden shadow-xl">

      {/* Header */}
      <div className="h-20 bg-slate-800 border-b border-slate-700"></div>

      <div className="px-6 pb-6 relative">

        {/* Profile */}
        <img
          src={
            photoUrl ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="profile"
          className="w-20 h-20 rounded-full border-4 border-[#0f172a] object-cover absolute -top-10"
        />

        <div className="pt-14">

          {/* Name */}
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-50">
                  {firstName} {lastName}
                </h1>

                <span className="px-2 py-1 text-xs rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                  Open
                </span>
              </div>

              <p className="text-sm text-slate-400 mt-1">
                {age && `${age} yrs`} {gender && `• ${gender}`}
              </p>
            </div>
          </div>

          {/* About */}
          <div className="mt-5">
            <h3 className="text-sm font-semibold text-slate-200 mb-2">
              About
            </h3>

            <p className="text-sm text-slate-400 leading-relaxed">
              {about || "No bio added yet."}
            </p>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div className="mt-5">
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs rounded-full bg-slate-800 text-slate-300 border border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Meta */}
          <div className="flex items-center gap-3 mt-5 text-sm text-slate-400">
            <div className="flex items-center gap-1">
              <FaMapMarkerAlt size={12} />
              India
            </div>

            <span>•</span>

            <span>Developer</span>
          </div>

          {/* Socials */}
          <div className="flex gap-4 mt-5">

            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white transition"
              >
                <FaGithub size={22} />
              </a>
            )}

            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white transition"
              >
                <FaLinkedin size={22} />
              </a>
            )}

          </div>

          <div className="border-t border-slate-700 my-5"></div>

          {/* Buttons */}
          <div className="flex gap-3">

            <button
              className="flex-1 h-12 rounded-xl border border-slate-600 text-slate-300 hover:bg-slate-800 transition"
              onClick={async ()=>{
               await handleSendRequest("ignored",_id);
               dispatch(removeFeed(_id));

              }}
            >
              Pass
            </button>
            
            <button
              className="flex-1 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition"
              onClick={async ()=>{
               await  handleSendRequest("interested",_id);
                dispatch(removeFeed(_id));

              }}
            >
              Collaborate
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default UserCard;