"use client";
import React, { useState } from "react";

export default function ProviderSignup() {
  const [mode, setMode] = useState("search");
  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    searchAddress: "",
    availableFrom: "",
    availableTo: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add form submission logic here
    alert("Provider signup submitted!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Service Provider Signup
        </h2>

        {/* Toggle buttons */}
        <div className="flex justify-center mb-6 space-x-4">
          <button
            type="button"
            className={`px-4 py-2 rounded-lg font-medium ${
              mode === "search"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setMode("search")}
          >
            Search Location
          </button>
          <button
            type="button"
            className={`px-4 py-2 rounded-lg font-medium ${
              mode === "manual"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setMode("manual")}
          >
            Enter Manually
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Conditional forms */}
          {mode === "search" ? (
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Search your address
              </label>
              <input
                type="text"
                name="searchAddress"
                value={form.searchAddress}
                onChange={handleChange}
                placeholder="Type your street, city, state..."
                className="w-full border rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {/* Example - search result (could be integrated with API) */}
              <div className="border rounded-lg p-3 bg-gray-50 mb-4">
                <p className="text-sm text-gray-600">
                  Example: 123 MG Road, Bengaluru, Karnataka
                </p>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Street
              </label>
              <input
                type="text"
                name="street"
                value={form.street}
                onChange={handleChange}
                placeholder="Enter street"
                className="w-full border rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              <label className="block text-gray-700 font-medium mb-2">
                City
              </label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter city"
                className="w-full border rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              <label className="block text-gray-700 font-medium mb-2">
                State
              </label>
              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
                className="w-full border rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          )}

          {/* Availability */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Available From
              </label>
              <input
                type="date"
                name="availableFrom"
                value={form.availableFrom}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Available To
              </label>
              <input
                type="date"
                name="availableTo"
                value={form.availableTo}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
