import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider.jsx';

const Navbar = () => {
  const { user, logOut } = useAuth();

  const handleLogout = () => {
    logOut().catch((error) => console.error(error));
  };

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'text-green-600 font-semibold' : 'hover:text-green-500 transition-colors'
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/plants"
          className={({ isActive }) =>
            isActive ? 'text-green-600 font-semibold' : 'hover:text-green-500 transition-colors'
          }
        >
          Plants
        </NavLink>
      </li>
      {user && (
        <li>
          <NavLink
            to="/my-profile"
            className={({ isActive }) =>
              isActive ? 'text-green-600 font-semibold' : 'hover:text-green-500 transition-colors'
            }
          >
            My Profile
          </NavLink>
        </li>
      )}
    </>
  );

  return (
    <nav className="navbar bg-white/80 backdrop-blur shadow-md sticky top-0 z-50 px-4 lg:px-10">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </label>
          <ul tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-10 p-2 shadow bg-white rounded-box w-52">
            {navLinks}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-2xl font-extrabold text-green-700">
          🍃 GreenNest
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-4">{navLinks}</ul>
      </div>

      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full ring ring-green-300 ring-offset-2">
                <img
                  alt="User Avatar"
                  src={user.photoURL || 'https://i.postimg.cc/mD4j4ZtP/monstera.jpg'}
                />
              </div>
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[10] p-3 shadow bg-white rounded-box w-52">
              <li className="font-semibold text-gray-600">{user.displayName || 'User'}</li>
              <li>
                <button onClick={handleLogout} className="btn btn-sm btn-outline text-red-500 hover:bg-red-100">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn btn-ghost btn-sm hover:text-green-600">Login</Link>
            <Link to="/signup" className="btn btn-success btn-sm text-white">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
