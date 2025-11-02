import React, { useEffect, useState } from 'react';
import PlantCard from '../../components/PlantCard.jsx';
import toast from 'react-hot-toast';

export default function TopRatedPlants() {
    const [plants, setPlants] = useState([]);

  useEffect(() => {
    fetch('./plants.json')
      .then((res) => res.json())
      .then((data) => setPlants(data))
      .catch((error) => toast.error(error));
  }, []);
   const top = plants
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
  return (
    <section className="py-12 bg-base-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Top Rated Indoor Plants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {top.map((plant) => (
            <PlantCard key={plant.plantId} plant={plant} />
          ))}
        </div>
      </div>
    </section>
  );
}
