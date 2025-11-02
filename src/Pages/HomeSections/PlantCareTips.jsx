import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function PlantCareTips() {
  const [caretips, setCareTips] = useState([]);
  useEffect(() => {
    fetch("/plantCaretip.json")
      .then((res) => res.json())
      .then((data) => setCareTips(data))
      .catch((err) => toast.error(err));
  }, []);
  return (
    <section className="py-12 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
          Plant Care Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caretips.map((tip, index) => (
            <div key={index} className="card bg-white shadow-xl rounded-xl p-6 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-green-700 mb-2">{tip.title}</h3>
              <p className="text-gray-600">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
