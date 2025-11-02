import React from 'react';
import HeroSection from './HomeSections/HeroSection';
import TopRatedPlants from '../Pages/HomeSections/TopRatedPlants'
import PlantCareTips from './HomeSections/PlantCareTips';
import GreenExperts from './HomeSections/GreenExperts';
import EcoDecorIdeas from './HomeSections/EcodecorIdeas';
import PlantOfTheWeek from './HomeSections/PlantOfTheWeek';
export default function Home() {
   return (
    <div className="home-page">
      <HeroSection />
      <TopRatedPlants />
      <PlantCareTips />
      <GreenExperts />
      <EcoDecorIdeas /> 
      <PlantOfTheWeek/>
    </div>
  );
}
