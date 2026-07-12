import { useState} from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/UserSlice";
import { BASE_URL } from "../utils/constants";
import toast from "react-hot-toast";
const Login = () => {
    const dispatch=useDispatch();
   const navigate=useNavigate();
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [firstName,setFirstName]=useState("");
    const [lastName,setLastName]=useState("");
    const [isLogin, setIsLogin] = useState(true);

    const handleLogin = async () => {
      
  try {
    const res = await axios.post(
       BASE_URL+"/login",
      {
        email,
        password,
      },{withCredentials:true}
    );
    dispatch(addUser(res.data.user));
       navigate("/feed");
  }  catch(err){
  toast.error(
    err?.response?.data?.message ||
    "Login failed"
  );
}
};

const handleSignup = async () => {
  try {
    const res=await axios.post(
      BASE_URL + "/signup",
      {
        firstName,
        lastName,
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );
   dispatch(addUser(res.data.user));
    toast.success("Account created successfully");
    navigate("/profile");
  } catch(err){
  toast.error(
    err?.response?.data?.message ||
    "signup failed"
  );
}
};
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="card w-full max-w-md bg-base-200 shadow-2xl border border-base-300">
        <div className="card-body">
         <h2 className="text-3xl font-bold text-center mb-2">
  {isLogin ? "Welcome Back" : "Join DevMeets"}
</h2>

<p className="text-center text-base-content/70 mb-6">
  {isLogin
    ? "Sign in to continue to DevMeets"
    : "Create your developer profile"}
</p>

{!isLogin && (
  <>
    <div className="form-control mb-4">
      <label className="label">
        <span className="label-text">
          First Name
        </span>
      </label>

      <input
        type="text"
        value={firstName}
        placeholder="John"
        className="input input-bordered w-full"
        onChange={(e) =>
          setFirstName(e.target.value)
        }
      />
    </div>

    <div className="form-control mb-4">
      <label className="label">
        <span className="label-text">
          Last Name
        </span>
      </label>

      <input
        type="text"
        value={lastName}
        placeholder="Doe"
        className="input input-bordered w-full"
        onChange={(e) =>
          setLastName(e.target.value)
        }
      />
    </div>
  </>
)}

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


          <button
  className="btn btn-primary w-full"
  onClick={isLogin ? handleLogin : handleSignup}
>
  {isLogin ? "Login" : "Create Account"}
</button>

<div className="divider">OR</div>

<p className="text-center text-sm text-base-content/70">
  {isLogin
    ? "New to DevMeets?"
    : "Already have an account?"}

  <button
    className="link link-primary ml-1"
    onClick={() => setIsLogin(!isLogin)}
  >
    {isLogin ? "Create Account" : "Login"}
  </button>
</p>
        </div>
      </div>
    </div>
  );
};

export default Login;