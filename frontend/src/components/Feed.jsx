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
      dispatch(addFeed(res.data.message));
    } catch (err) {
      console.error(err);

      if (err.response?.status === 401) {
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  return (feed && <div className="min-h-screen flex justify-center items-center">
  <UserCard user={feed[0]} />
</div>);
};

export default Feed;
