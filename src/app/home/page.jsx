"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import Chatbot from "../components/chatbot";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [apiServices, setApiServices] = useState([]);

  const staticServices = [
    { id: 1, name: "Plumbing", icon: "🚰", color: "bg-blue-50" },
    { id: 2, name: "Electrical", icon: "💡", color: "bg-yellow-50" },
    { id: 3, name: "Cleaning", icon: "🧹", color: "bg-green-50" },
    { id: 4, name: "Painting", icon: "🎨", color: "bg-pink-50" },
    { id: 5, name: "Carpentry", icon: "🪚", color: "bg-orange-50" },
    { id: 6, name: "Gardening", icon: "🌿", color: "bg-lime-50" },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get("/api/v1/services");
        if (response.data) setApiServices(response.data.data);
      } catch (error) {
        console.error("Error fetching services:", error.message);
      }
    };
    fetchServices();
  }, []);

  const services = apiServices.length > 0 ? apiServices : staticServices;

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO SPLIT */}
      <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Trusted Home Service Providers
            </h1>
            <p className="text-lg text-blue-100 mb-8">
              From plumbing to gardening – everything you need in one place.
            </p>
            {/* Search */}
            <div className="flex bg-white rounded-xl shadow-lg overflow-hidden max-w-md">
              <input
                type="text"
                placeholder="Search for a service..."
                className="flex-1 px-4 py-3 text-gray-800 outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 text-white font-semibold transition">
                Search
              </button>
            </div>
          </div>
          {/* Right - Illustration placeholder */}
          <div className="hidden md:block text-8xl text-center">
            🏠✨
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Popular Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <Link
              key={service.id}
              href={{
                pathname: "home/providers",
                query: { serviceName: service.name, id: service.id },
              }}
              className={`p-8 rounded-2xl shadow hover:shadow-lg transition cursor-pointer flex flex-col items-center text-center ${service.color}`}
            >
              <div className="text-6xl mb-4">{service.icon || "🔧"}</div>
              <h3 className="text-xl font-semibold text-gray-800">
                {service.name}
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                Expert help for {service.name.toLowerCase()} needs.
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          How It Works
        </h2>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl mb-4">🔍</div>
            <h4 className="font-semibold text-lg">1. Search</h4>
            <p className="text-gray-600">Find the service you need in seconds.</p>
          </div>
          <div>
            <div className="text-5xl mb-4">⚖️</div>
            <h4 className="font-semibold text-lg">2. Compare</h4>
            <p className="text-gray-600">Check providers and reviews easily.</p>
          </div>
          <div>
            <div className="text-5xl mb-4">🤝</div>
            <h4 className="font-semibold text-lg">3. Hire</h4>
            <p className="text-gray-600">Book and get your job done hassle-free.</p>
          </div>
        </div>
      </section>

      {/* PROVIDER CTA (FULL BANNER) */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 text-center">
        <h3 className="text-3xl font-bold mb-4">
          Want to Offer Your Services?
        </h3>
        <p className="mb-6 text-lg text-indigo-200">
          Join as a provider and connect with customers in your area.
        </p>
        <Link
          href="/user/signup?provider=true"
          className="inline-block bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Become a Provider
        </Link>
      </section>

      {/* FLOATING CHATBOT */}
      <div className="fixed bottom-6 right-6 z-50">
        <Chatbot />
      </div>
    </div>
  );
}
