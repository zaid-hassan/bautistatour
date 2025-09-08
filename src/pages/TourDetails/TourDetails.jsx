import React from "react";
import { useParams } from "react-router-dom";
import { tours } from "../Tours/tours";

export default function TourDetails() {
  const { slug } = useParams();
  const tour = tours.find((t) => t.slug === slug);

  if (!tour) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-700">🚫 Tour Not Found!</h1>
      </div>
    );
  }

  const whatsappLink = `https://wa.me/YOUR_PHONE_NUMBER?text=${encodeURIComponent(
    tour.integrations.whatsapp.query
  )}`;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="relative w-full h-[400px] overflow-hidden">
        <img
          src={tour.featuredImage}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
          <div className="container mx-auto p-6 md:p-12 text-white">
            <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
              {tour.title}
            </h1>
            <p className="text-lg mt-2 flex items-center drop-shadow-md">
              <span role="img" aria-label="pin" className="mr-2">
                📍
              </span>
              {tour.details.location}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto p-6 md:p-12  relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                About the Tour
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {tour.details.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-green-600">
                  ✅ What’s Included
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {tour.details.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-red-500">
                  ❌ What’s Not Included
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {tour.details.excludes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-20 border border-gray-100">
              <h3 className="text-2xl font-extrabold text-gray-900 border-b pb-4">
                Book Your Spot
              </h3>

              <div className="mt-6 space-y-4">
                {tour.pricing.map((priceOption) => (
                  <div
                    key={priceOption.type}
                    className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
                  >
                    <span className="text-gray-600 font-medium">
                      {priceOption.type}
                    </span>
                    <span className="font-bold text-lg text-gray-900">
                      ${priceOption.amount}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl shadow-md transition duration-200"
                >
                  💬 Contact on WhatsApp
                </a>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition duration-200">
                  💳 Book with PayPal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
