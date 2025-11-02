import { a, b } from 'framer-motion/client';
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

export default function PlantOfTheWeek() {
    const [topPlant, setTopPlant]=useState(null);
    useEffect(()=>{
        fetch("/plants.json")
        .then(res=>res.json())
        .then(data=>{
           const sorted = data.slice().sort((a, b) => b.rating - a.rating);
            setTopPlant(sorted[0]);
        });
    },[])
      if (!topPlant) return <p className="text-center py-8">Loading top plant...</p>;
 return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6 text-center">
      <h2 className="text-2xl font-bold text-green-700 mb-2">Plant of the Week</h2>
      <img
        src={topPlant.image}
        alt={topPlant.plantName}
        className="w-full h-64 object-cover rounded-lg mb-4"
      />
      <h3 className="text-xl font-semibold">{topPlant.plantName}</h3>
      <p className="text-gray-600 mb-2">Rating: {topPlant.rating} ★</p>
      <p className="text-gray-700">{topPlant.description}</p>
    </div>
  );
}
