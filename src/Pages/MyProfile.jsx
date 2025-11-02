import React, { useState } from "react";
import { useAuth } from "../context/AuthProvider.jsx";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function MyProfile() {
  const { user, updateUserProfile } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photoURL = form.photoURL.value;

    setLoading(true);
    updateUserProfile(name, photoURL)
      .then(() => {
        toast.success("Profile updated successfully!");
      })
      .catch((error) => {
        toast.error(error.message || "Failed to update profile");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 px-4 py-12 flex flex-col items-center gap-10">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-green-700 text-center"
      >
        My Profile
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="card w-96 bg-white shadow-2xl rounded-2xl hover:shadow-3xl transition-shadow duration-300"
      >
        <figure className="px-10 pt-10">
          <div className="avatar">
            <div className="w-32 h-32 rounded-full ring ring-green-400 ring-offset-base-100 ring-offset-2 overflow-hidden hover:scale-105 transform transition-transform duration-300">
              <img
                src={user?.photoURL || "https://i.postimg.cc/mD4j4ZtP/monstera.jpg"}
                alt="Profile"
              />
            </div>
          </div>
        </figure>
        <div className="card-body items-center text-center">
          <h3 className="card-title text-2xl">{user?.displayName || "No Name"}</h3>
          <p className="text-gray-600">{user?.email}</p>
        </div>
      </motion.div>


      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card w-full max-w-md bg-white shadow-2xl rounded-2xl"
      >
        <form onSubmit={handleUpdate} className="card-body space-y-5">
          <h3 className="text-2xl font-bold text-green-700 text-center">
            Update Your Profile
          </h3>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Name</span>
            </label>
            <input
              type="text"
              name="name"
              defaultValue={user?.displayName || ""}
              className="input input-bordered w-full focus:ring-2 focus:ring-green-400"
              placeholder="Enter your name"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Photo URL</span>
            </label>
            <input
              type="text"
              name="photoURL"
              defaultValue={user?.photoURL || ""}
              className="input input-bordered w-full focus:ring-2 focus:ring-green-400"
              placeholder="Enter photo URL"
            />
          </div>

          <div className="form-control mt-4">
            <button
              type="submit"
              className={`btn btn-success w-full ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
