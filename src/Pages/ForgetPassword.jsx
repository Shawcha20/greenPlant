import React, { useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Mail } from "lucide-react";

export default function ForgotPassword() {
  const { passwordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");

    try {
      setLoading(true);
      await passwordReset(email);
      toast.success("Password reset email sent! Please check your inbox.");
      setEmail("");
    } catch (err) {
      toast.error(err.message || "Failed to send reset email");
    } finally {
      setLoading(false);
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
          Forgot Password 🔑
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Enter your registered email address and we’ll send you a reset link.
        </p>

 
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full focus:ring-2 focus:ring-green-400 pl-10"
            />
            <Mail className="absolute left-3 top-9 text-gray-400" size={18} />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-success w-full text-white font-semibold"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link
            to="/login"
            className="text-green-600 hover:underline font-medium"
          >
            ← Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
