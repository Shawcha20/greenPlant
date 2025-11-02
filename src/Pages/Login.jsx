import React, { useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { useLocation, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const { signIn, googleSignIn } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState({ email: "", password: "", general: "" });
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";


  const handleSubmit = (e) => {
    e.preventDefault();
    setError({ email: "", password: "", general: "" });

    const { email, password } = form;

  
    if (!email || !password) {
      setError({
        email: !email ? "Email is required" : "",
        password: !password ? "Password is required" : "",
        general: ""
      });
      return;
    }

    signIn(email, password)
      .then(() => {
        toast.success("Logged in successfully!");
        navigate(from, { replace: true });
      })
      .catch((err) => {
     
        if (err.message.includes("auth/user-not-found")) {
          setError({ ...error, general: "User not found. Please sign up first." });
        } else if (err.message.includes("auth/wrong-password")) {
          setError({ ...error, general: "Incorrect password. Try again." });
        } else {
          setError({ ...error, general: err.message });
        }
      });
  };


  const handleGoogle = async () => {
    try {
      await googleSignIn();
      toast.success("Signed in with Google!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message || "Google sign-in failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8"
      >
        <h2 className="text-3xl font-bold text-center text-green-700 mb-2">
          Welcome Back 🌿
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Log in to continue to <span className="font-semibold">GreenNest</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
      
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              required
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                setError({ ...error, email: "", general: "" });
              }}
              className="input input-bordered w-full focus:ring-2 focus:ring-green-400"
            />
            {error.email && (
              <p className="text-red-500 text-sm mt-1">{error.email}</p>
            )}
          </div>

          <div className="relative">
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="relative flex items-center">
              <input
                required
                type={show ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => {
                  setForm({ ...form, password: e.target.value });
                  setError({ ...error, password: "", general: "" });
                }}
                className="input input-bordered w-full focus:ring-2 focus:ring-green-400 pr-10"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShow((prev) => !prev)}
                onMouseDown={(e) => e.preventDefault()} 
                className="absolute right-3 text-gray-500 hover:text-green-600 cursor-pointer z-10"
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {error.password && (
              <p className="text-red-500 text-sm mt-1">{error.password}</p>
            )}
          </div>

         
          {error.general && (
            <p className="text-red-500 text-center text-sm">{error.general}</p>
          )}

         
          <div className="flex justify-between items-center text-sm">
            <Link
              to="/forgot-password"
              className="text-green-600 hover:underline"
            >
              Forgot Password?
            </Link>
            <button className="btn btn-success px-6">Login</button>
          </div>
        </form>

        
        <div className="divider text-gray-400">OR</div>

        
        <button
          onClick={handleGoogle}
          className="btn btn-outline w-full flex items-center justify-center gap-2"
        >
          <FcGoogle size={20} />
          Continue with Google
        </button>

        
        <p className="text-center text-sm mt-5 text-gray-600">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-green-600 hover:underline font-semibold"
          >
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
