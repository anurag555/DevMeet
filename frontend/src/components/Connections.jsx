import { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import ConnectionCard from "./connectionCard";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";
import { useNavigate } from "react-router";

const Connections = () => {
    const navigate=useNavigate();
    const connections=useSelector((store)=>store.connections);
    const dispatch=useDispatch();
    const fetchConnections=async()=>{
      try{
         const res=await axios.get(BASE_URL+"/user/connections",{
            withCredentials:true,
         });
         console.log(res.data.data);
         dispatch(addConnections(res.data.data));
      } catch(err)
      {
         console.error(err);
      } 
    };
    useEffect(()=>{
        fetchConnections();
    },[]);
    if (!connections)return ;


  if (connections.length === 0) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">

      <div className="bg-[#0f172a] border border-slate-700 rounded-3xl p-10 text-center max-w-md w-full">

        <div className="text-6xl mb-4">
          🤝
        </div>

        <h1 className="text-2xl font-bold text-white">
          No Connections Yet
        </h1>

        <p className="text-slate-400 mt-3">
          Start connecting with developers to build your network and collaborate on exciting projects.
        </p>

        <button
          className="btn btn-primary mt-6"
          onClick={() => navigate("/feed")}
        >
          Discover Developers
        </button>

      </div>

    </div>
  );
}


  return (
    <div className="min-h-screen bg-[#071226] px-4 py-8">

  <div className="max-w-6xl mx-auto">

    {/* Header */}

    <div className="mb-8">
      <h1 className="text-3xl font-bold text-white">
        Your Connections
      </h1>

      <p className="text-slate-400 mt-2">
        Developers you've connected with on DevMeets.
      </p>
    </div>

    {/* Stats */}

    <div className="bg-[#0f172a] border border-slate-700 rounded-2xl p-4 mb-8">
      <p className="text-slate-400 text-sm">
        Total Connections
      </p>

      <h2 className="text-2xl font-bold text-white">
        0
      </h2>
    </div>

    {/* Connections Grid */}

   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {connections.map((connection) => (
    <ConnectionCard
      key={connection._id}
      user={connection}
    />
  ))}
</div>

      {/* Future ConnectionCard Components */}

      <div className="bg-[#0f172a] border border-slate-700 rounded-2xl p-6 flex flex-col items-center text-center">

        <div className="w-16 h-16 rounded-full bg-slate-800 mb-4"></div>

        <h3 className="text-white font-semibold">
          No Connections Yet
        </h3>

        <p className="text-slate-400 text-sm mt-2">
          Start collaborating with developers and build your network.
        </p>

      </div>

    </div>

  </div>
  );
};

export default Connections
