import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useNavigate } from "react-router";

const EditProfile = ({ user }) => {
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    age: user?.age || "",
    gender: user?.gender || "",
    about: user?.about || "",
    skills: user?.skills?.join(", ") || "",
    photoUrl: user?.photoUrl || "",
    college: user?.college || "",
    role: user?.role || "",
    location: user?.location || "",
    github: user?.github || "",
    linkedin: user?.linkedin || "",
    isOpenToCollaborate: user?.isOpenToCollaborate ?? true,
  });

  

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate=useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setMessage("");

      const payload = {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

     await axios.patch(
  BASE_URL+"/profile/edit",
  payload,
  {
    withCredentials: true,
  }
);
          
      setMessage("Profile updated successfully");

      
    } catch (err) {
      setMessage(
        err?.response?.data?.message ||
          "Failed to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen bg-[#071226] py-6 md:py-10 px-4">
     <div className="max-w-6xl mx-auto grid lg:grid-cols-[420px_1fr] gap-8">

        {/* Preview Card */}

        <div className="order-2 lg:order-1">
          <div className="bg-[#0f172a] border border-slate-700 rounded-3xl overflow-hidden shadow-xl">

            <div className="h-20 bg-slate-800 border-b border-slate-700" />

            <div className="px-6 pb-6 relative">

              <img
                src={
                  formData.photoUrl ||
                  "https://avatar.iran.liara.run/public"
                }
                alt="profile"
                className="w-20 h-20 rounded-full object-cover border-4 border-[#0f172a] absolute -top-10"
              />

              <div className="pt-14">

                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-white">
                    {formData.firstName} {formData.lastName}
                  </h2>

                  {formData.isOpenToCollaborate && (
                    <span className="px-2 py-1 text-xs rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                      Open
                    </span>
                  )}
                </div>

                <p className="text-slate-400 text-sm mt-1">
                  {formData.role}
                </p>

                <p className="text-slate-400 text-sm">
                  {formData.college}
                </p>

                <p className="text-slate-300 mt-4">
                  {formData.about}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {formData.skills
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean)
                    .map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs rounded-full bg-slate-800 border border-slate-700 text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Form */}

      <div className="order-1 lg:order-2 bg-[#0f172a] border border-slate-700 rounded-3xl p-5 md:p-8">

          <h1 className="text-3xl font-bold text-white mb-6">
            Edit Profile
          </h1>
           <h2 className="text-lg font-semibold text-white mb-4">
  Personal Information
</h2>
          <div className="grid md:grid-cols-2 gap-4">

            <input
              className="input input-bordered bg-slate-800 border-slate-700"
              placeholder="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
            />

            <input
              className="input input-bordered bg-slate-800 border-slate-700"
              placeholder="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
            />

           <div className="md:col-span-2">
  <label className="text-sm text-slate-400 block mb-2">
    Email Address
  </label>

  <div className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-300 flex justify-between items-center">
    <span>{user?.email}</span>

    <span className="text-xs text-slate-500">
      Cannot be changed
    </span>
  </div>
</div>

            <input
              className="input input-bordered bg-slate-800 border-slate-700"
              placeholder="Age"
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
            />

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="select select-bordered bg-slate-800 border-slate-700"
            >
              <option value="">Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
                
             <div className="md:col-span-2 mt-4">
  <h2 className="text-lg font-semibold text-white">
    Professional Details
  </h2>

  <p className="text-sm text-slate-400 mt-1">
    Tell other developers about your background.
  </p>
</div>


            <input
              className="input input-bordered bg-slate-800 border-slate-700"
              placeholder="Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
            />

            <input
              className="input input-bordered bg-slate-800 border-slate-700"
              placeholder="College"
              name="college"
              value={formData.college}
              onChange={handleChange}
            />

            <input
              className="input input-bordered bg-slate-800 border-slate-700"
              placeholder="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
            />

          </div>

          <textarea
            className="textarea textarea-bordered bg-slate-800 border-slate-700 w-full mt-4"
            rows="4"
            placeholder="About"
            name="about"
            value={formData.about}
            onChange={handleChange}
          />

          <input
            className="input input-bordered bg-slate-800 border-slate-700 w-full mt-4"
            placeholder="Skills (comma separated)"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
          />

          <input
            className="input input-bordered bg-slate-800 border-slate-700 w-full mt-4"
            placeholder="Photo URL"
            name="photoUrl"
            value={formData.photoUrl}
            onChange={handleChange}
          />
                 <div className="mt-6">
  <h2 className="text-lg font-semibold text-white">
    Social Links
  </h2>

  <p className="text-sm text-slate-400 mt-1">
    Share your developer profiles.
  </p>
</div>

          <input
            className="input input-bordered bg-slate-800 border-slate-700 w-full mt-4"
            placeholder="GitHub URL"
            name="github"
            value={formData.github}
            onChange={handleChange}
          />

          <input
            className="input input-bordered bg-slate-800 border-slate-700 w-full mt-4"
            placeholder="LinkedIn URL"
            name="linkedin"
            value={formData.linkedin}
            onChange={handleChange}
          />

          <div className="form-control mt-4">
            <label className="label cursor-pointer justify-start gap-3">
              <input
                type="checkbox"
                className="toggle toggle-primary"
                name="isOpenToCollaborate"
                checked={formData.isOpenToCollaborate}
                onChange={handleChange}
              />
              <span className="label-text">
                Open To Collaborate
              </span>
            </label>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn bg-blue-600 hover:bg-blue-700 text-white border-none w-full mt-6"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>

        <button
  className="
  text-blue-400
  hover:text-blue-300
  mt-4
  text-sm
  font-medium
  transition
  "
  onClick={()=>{
    navigate("/profile/password");
  }}
>
  Change Password →
</button>

          {message && (
            <p className="text-center mt-4 text-slate-300">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditProfile;