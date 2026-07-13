import axios from "axios";
import { BASE_URL } from "../utils/constants";
import RequestCard from "./RequestCard";
import { useDispatch, useSelector } from "react-redux";
import { addRequests } from "../utils/requestSlice";
import { useEffect } from "react";


const Requests = () => {
    const requests=useSelector((store)=>store.requests);
    const dispatch=useDispatch();
    const fetchrequests=async()=>{
        try{
       const res=await axios.get(BASE_URL+"/user/requests",{
        withCredentials:true,
       });

       dispatch(addRequests(res.data.data));
        }catch(err)
        {
             console.log(err?.response?.data?.message);
        }
    };
    useEffect(()=>{
     fetchrequests();
    },[]);
   if (requests.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">

        <div className="bg-[#0f172a] border border-slate-700 rounded-3xl p-10 text-center max-w-md w-full">

          <div className="text-6xl mb-4">
            📬
          </div>

          <h1 className="text-2xl font-bold text-white">
            No Pending Requests
          </h1>

          <p className="text-slate-400 mt-3">
            You don't have any connection requests at the moment.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#071226] px-4 py-8">

      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Connection Requests
          </h1>

          <p className="text-slate-400 mt-2">
            Developers who want to connect with you.
          </p>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {requests.map((request) => (
    <RequestCard
       key={request.requestId}
    user={request.user}
    requestId={request.requestId}
    />
  ))}
</div>

      </div>

    </div>
  );
};


export default Requests
