import { useState} from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/UserSlice";
import { BASE_URL } from "../utils/constants";
const Login = () => {
    const dispatch=useDispatch();
   const navigate=useNavigate();
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const handleLogin = async () => {
      
  try {
    const res = await axios.post(
       BASE_URL+"/login",
      {
        email,
        password,
      },{withCredentials:true}
    );

    console.log(res.data);
    dispatch(addUser(res.data.user));
       navigate("/feed");
  } catch (err) {
    console.log(err);
  }
};
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="card w-full max-w-md bg-base-200 shadow-2xl border border-base-300">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center mb-2">
            Welcome Back
          </h2>

          <p className="text-center text-base-content/70 mb-6">
            Sign in to continue to DevMeets
          </p>

          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text">Email</span>
            </label>

            <input
              type="email"
               value={email}
              placeholder="you@example.com"
              className="input input-bordered w-full"
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          <div className="form-control mb-6">
            <label className="label">
              <span className="label-text">Password</span>
            </label>

            <input
              type="password"
              value={password}
              placeholder="••••••••"
              className="input input-bordered w-full"
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary w-full" 
          onClick={handleLogin}>
            Login
          </button>
          <div className="divider">OR</div>

          <p className="text-center text-sm text-base-content/70">
            New to DevMeets?{" "}
            <span className="link link-primary font-medium">
              Create Account
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;