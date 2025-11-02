import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

export default function HeroSection() {
  return (
    <section className="relative w-full">
      <Swiper
        spaceBetween={0}
        centeredSlides
        loop
        effect="fade"
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        className="h-[90vh] w-full"
      >
        {[
          {
            title: "Breathe Life Into Your Home",
            subtitle: "Discover our collection of air-purifying plants.",
            image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80",
          },
          {
            title: "Expert Care, Happy Plants",
            subtitle: "Book a consultation with our green experts today.",
            image: "https://images.unsplash.com/photo-1602349463385-1e4a82f8e62b?auto=format&fit=crop&w=1200&q=80",
          },
          {
            title: "Bring Nature Indoors",
            subtitle: "Explore our curated selection of indoor plants.",
            image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
          },
          {
            title: "Style Meets Sustainability",
            subtitle: "Elegant greenery for modern living spaces.",
            image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
          },
        ].map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="h-full flex flex-col justify-center items-center text-center bg-cover bg-center text-white"
              style={{ backgroundImage: `url('${slide.image}')` }}
            >
              <div className="bg-black bg-opacity-50 p-6 rounded-xl max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                <p className="text-lg md:text-xl">{slide.subtitle}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
