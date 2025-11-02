import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';
export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      <main className="flex-grow p-4 lg:p-8 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
