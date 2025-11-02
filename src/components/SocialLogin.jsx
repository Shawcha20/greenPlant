import React from 'react';
import { useAuth } from '../context/AuthProvider.jsx';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaGoogle } from 'react-icons/fa';

export default function SocialLogin  ()  {
  const { googleSignIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then(() => navigate(from, { replace: true }))
      .catch((error) => console.error(error));
  };

  return (
    <div className="w-full mt-4">
      <div className="divider text-gray-500">OR</div>
      <button
        onClick={handleGoogleSignIn}
        className="btn btn-outline btn-success w-full flex items-center justify-center gap-2"
      >
        <FaGoogle className="text-lg" />
        Continue with Google
      </button>
    </div>
  );
};

