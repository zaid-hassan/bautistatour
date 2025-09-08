// A helper function to find the starting price from the pricing array
const getStartingPrice = (pricing) => {
  if (!pricing || pricing.length === 0) {
    return 'N/A';
  }
  const minPrice = Math.min(...pricing.map(option => option.amount));
  return minPrice;
};

export default function TourCard({ tour, onTourClick }) { // Accept onTourClick prop
  const startingPrice = getStartingPrice(tour.pricing);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full">
      <div className="relative">
        <img
          src={tour.featuredImage}
          alt={tour.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-0 right-0 bg-blue-600 text-white py-1 px-3 m-2 rounded-full text-sm font-bold">
          {tour.tags[0]}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-xl font-bold text-gray-800 truncate">{tour.title}</h2>
        <p className="text-gray-600 text-sm mt-1 h-10">{tour.tagline}</p>

        <div className="flex items-center text-sm text-gray-500 mt-4 space-x-4">
          <span className="flex items-center">
            <span role="img" aria-label="clock" className="mr-1.5">⏰</span>
            {tour.details.duration}
          </span>
          <span className="flex items-center">
             <span role="img" aria-label="pin" className="mr-1.5">📍</span>
            {tour.details.location}
          </span>
        </div>
        
        <div className="mt-auto pt-4">
            <div className="text-2xl font-black text-gray-900">
                <span className="text-sm font-medium">From </span>
                ${startingPrice}
                <span className="text-sm font-medium text-gray-500"> / person</span>
            </div>
            {/* The onClick event now triggers the function from the parent page */}
            <button 
              onClick={() => onTourClick(tour)} 
              className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
            >
                View Details
            </button>
        </div>
      </div>
    </div>
  );
}