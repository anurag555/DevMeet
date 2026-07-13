import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const feed=useSelector((store)=>store.feed);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getFeed = async () => {
    try {
      const res = await axios.get(
        BASE_URL + "/feed",
        {
          withCredentials: true,
        }
      );
      dispatch(addFeed(res.data.user));
     
    } catch (err) {
     console.log(err?.response?.data?.message);

      if (err.response?.status === 401) {
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  if(!feed) return ;
  if (feed.length === 0) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">

      <div className="bg-[#0f172a] border border-slate-700 rounded-3xl p-10 text-center max-w-md w-full">

        <div className="text-6xl mb-4">
          🎉
        </div>

        <h1 className="text-2xl font-bold text-white">
          You're All Caught Up
        </h1>

        <p className="text-slate-400 mt-3">
          No more developers to discover right now.
          Check back later for new connections.
        </p>

        <button
          className="btn btn-primary mt-6"
          onClick={() => window.location.reload()}
        >
          Refresh Feed
        </button>

      </div>

    </div>
  );
}

  return (feed && <div className="min-h-screen flex justify-center items-center">
  <UserCard user={feed[0]} />
</div>);
};

export default Feed;
