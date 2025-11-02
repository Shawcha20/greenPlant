import React from "react";

export default function GreenExperts() {
  return (
    <section className="py-12 bg-green-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
          Meet Our Green Experts
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { img: "https://randomuser.me/api/portraits/men/75.jpg", name: "Dr. Aris", role: "Pest & Disease Control" },
            { img: "https://randomuser.me/api/portraits/men/32.jpg", name: "Maria", role: "Tropical Plants" },
            { img: "https://randomuser.me/api/portraits/women/22.jpg", name: "Sam", role: "Succulents & Cacti" },
          ].map((expert, idx) => (
            <div key={idx} className="card bg-white shadow-xl rounded-xl p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="avatar mx-auto mb-4">
                <div className="w-28 h-28 rounded-full overflow-hidden ring ring-green-400 ring-offset-base-100 ring-offset-2">
                  <img src={expert.img} alt={expert.name} className="object-cover w-full h-full"/>
                </div>
              </div>
              <h4 className="font-bold text-lg text-green-700">{expert.name}</h4>
              <p className="text-gray-600">{expert.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
