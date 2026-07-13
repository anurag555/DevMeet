import { Outlet, useLocation, useNavigate } from "react-router";
import NavBar from "./NavBar";
import Footer from "./Footer";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/UserSlice";
import { useEffect } from "react";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location =useLocation();
  const userData = useSelector((store) => store.user);

  const fetchUser = async () => {
    try {
      const res = await axios.get(
        BASE_URL + "/profile/view",
        {
          withCredentials: true,
        }
      );

      dispatch(addUser(res.data.user));
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
      }
      console.log(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    if (!userData) {
      fetchUser();
    }
  }, [userData]);

  return (
  <>
    {location.pathname !== "/login" && <NavBar />}

    <Outlet />

    {location.pathname !== "/login" && <Footer />}
  </>
  );
};

export default Body;