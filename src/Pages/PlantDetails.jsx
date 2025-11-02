import React from 'react';
import { useLoaderData } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider.jsx';
import toast from 'react-hot-toast';

export default function PlantDetails() {
  const plant = useLoaderData();
  const { user } = useAuth();
  const {
    plantName,
    image,
    description,
    price,
    rating,
    availableStock,
    careLevel,
    providerName,
  } = plant;

  const handleBookingSubmit = (e) => {
    e.preventDefault();
   // console.log('Booking submitted for:', e.target.name.value);
    toast.success('Consultation booked successfully!');
    e.target.reset();
  };

  return (
    <div className="container mx-auto p-4 md:p-12 space-y-12">

      <div className="flex flex-col md:flex-row gap-8">

        <div className="md:w-1/2">
          <img
            src={image}
            alt={plantName}
            className="w-full h-auto rounded-xl shadow-2xl object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="md:w-1/2 flex flex-col justify-between">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-green-700">{plantName}</h1>
            <p className="text-gray-700 text-lg">{description}</p>
            
            <div className="divider"></div>
            
            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <div>
                <span className="font-semibold">Price: </span>
                <span className="text-green-600 text-xl font-bold">${price}</span>
              </div>
              <div>
                <span className="font-semibold">Rating: </span>
                <span className="badge badge-success">{rating} ★</span>
              </div>
              <div>
                <span className="font-semibold">Care Level: </span>
                <span className="badge badge-info">{careLevel}</span>
              </div>
              <div>
                <span className="font-semibold">Stock: </span>
                <span>{availableStock} available</span>
              </div>
              <div className="col-span-2">
                <span className="font-semibold">Provider: </span>
                <span className="text-gray-800">{providerName}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card w-full max-w-lg mx-auto bg-base-100 shadow-2xl rounded-xl p-6 hover:shadow-3xl transition-shadow duration-300">
        <form onSubmit={handleBookingSubmit} className="space-y-5">
          <h2 className="text-2xl font-bold text-green-700 text-center">
            Book a Consultation
          </h2>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Name</span>
            </label>
            <input
              type="text"
              name="name"
              defaultValue={user?.displayName || ''}
              placeholder="Your Name"
              className="input input-bordered w-full focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Email</span>
            </label>
            <input
              type="email"
              name="email"
              defaultValue={user?.email || ''}
              placeholder="Your Email"
              className="input input-bordered w-full focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div className="form-control mt-4">
            <button type="submit" className="btn btn-success w-full">
              Book Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
