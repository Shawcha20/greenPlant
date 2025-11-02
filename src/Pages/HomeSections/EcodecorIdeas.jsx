import React from "react";

export default function EcoDecorIdeas() {
  return (
    <section className="py-12 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
          Eco Decor Ideas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { img: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80", label: "Hanging Planters" },
            { img: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80", label: "Shelf Styling" },
            { img: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80", label: "Office Greenery" },
          ].map((item, index) => (
            <div key={index} className="card bg-white shadow-xl rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300">
              <figure>
                <img src={item.img} alt={item.label} className="w-full h-48 object-cover"/>
              </figure>
              <div className="p-4 text-center font-semibold">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
