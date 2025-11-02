import React from 'react'
import { useLoaderData } from 'react-router-dom'
import PlantCard from '../components/PlantCard';

export default function AllPlants() {
    const plantsData=useLoaderData();
   // console.log(plantsData);
  return (
    <div className='grid grid-cols-3 gap-4'>
      {plantsData.map((plant) => (
            <PlantCard key={plant.plantId} plant={plant} />
          ))}
    </div>
  )
}
