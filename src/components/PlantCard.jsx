import React from 'react';
import { Link } from 'react-router-dom';

const PlantCard = ({ plant }) => {
  const { plantId, plantName, image, price, rating } = plant;

  return (
    <div className="card bg-white border border-gray-100 shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-transform duration-300 hover:-translate-y-1">
      <figure>
        <img src={image} alt={plantName} className="h-56 w-full object-cover" />
      </figure>
      <div className="card-body p-5">
        <h2 className="card-title text-lg font-bold text-green-700">{plantName}</h2>
        <div className="flex justify-between items-center mt-2 mb-3">
          <span className="text-lg font-semibold text-green-600">${price}</span>
          <span className="text-sm text-gray-500">⭐ {rating}</span>
        </div>
        <div className="card-actions">
          <Link to={`/plant/${plantId}`} className="btn btn-success w-full text-white">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
