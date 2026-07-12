import { useDispatch } from 'react-redux';
import {BASE_URL} from '../utils/constants';
import axios from "axios";
import { removeRequest } from '../utils/requestSlice';




const RequestCard = ({ user,requestId }) => {
  const dispatch=useDispatch();
  console.log(requestId);
  console.log(user);
  const reviewRequest=async(status)=>{
   try{
          await axios.post(BASE_URL+"/request/review/"+status+"/"+requestId,{},{
          withCredentials:true,
         });
   }catch(err)
   {
    console.error(err.message);
   }
  };
  return (
    <div className="bg-[#0f172a] border border-slate-700 rounded-2xl p-5">

      <div className="flex gap-4">

        <img
          src={user.photoUrl}
          alt="profile"
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>
          <h2 className="text-lg font-semibold text-white">
            {user.firstName} {user.lastName}
          </h2>

          <p className="text-slate-400 text-sm">
            {user.role}
          </p>

          <p className="text-slate-500 text-xs">
            {user.location}
          </p>
        </div>

      </div>

      <p className="text-slate-300 text-sm mt-4">
        {user.about}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {user.skills?.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="badge badge-outline"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex gap-3 mt-5">

        <button
          className="btn btn-success flex-1" onClick={async ()=>{await reviewRequest("accepted");
            dispatch(removeRequest(requestId));
          }

      }
        >
          Accept
        </button>

        <button
          className="btn btn-error flex-1" onClick={async ()=> {await reviewRequest("rejected");
            dispatch(removeRequest(requestId));}
          }
        >
          Reject
        </button>

      </div>

    </div>
  );
};

export default RequestCard;