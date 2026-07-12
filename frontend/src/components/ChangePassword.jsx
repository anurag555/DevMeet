import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useNavigate } from "react-router";

const ChangePassword = () => {
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await axios.patch(
        BASE_URL + "/profile/password",
        {
          oldPassword,
          newPassword,
          confirmPassword,
        },
        {
          withCredentials: true,
        }
      );

      setMessage(res.data.message);

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/profile");
      }, 1500);
    } catch (err) {
      setMessage(
        err?.response?.data?.message ||
          "Failed to update password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#071226] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#0f172a] border border-slate-700 rounded-3xl p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-white mb-2">
          Change Password
        </h1>

        <p className="text-slate-400 mb-6">
          Keep your account secure by using a
          strong password.
        </p>

        <div className="space-y-4">

          <input
            type="password"
            placeholder="Current Password"
            className="input input-bordered bg-slate-800 border-slate-700 w-full"
            value={oldPassword}
            onChange={(e) =>
              setOldPassword(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="New Password"
            className="input input-bordered bg-slate-800 border-slate-700 w-full"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Confirm New Password"
            className="input input-bordered bg-slate-800 border-slate-700 w-full"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
          />

        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="btn bg-blue-600 hover:bg-blue-700 text-white border-none w-full mt-6"
        >
          {loading
            ? "Updating..."
            : "Update Password"}
        </button>

        <button
          onClick={() =>
            navigate("/profile")
          }
          className="btn btn-ghost w-full mt-3"
        >
          Back to Profile
        </button>

        {message && (
          <p className="text-center mt-4 text-slate-300">
            {message}
          </p>
        )}

      </div>
    </div>
  );
};

export default ChangePassword;