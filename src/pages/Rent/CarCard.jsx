export default function CarCard({ car }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col items-center">
      <img
        src={car.image}
        alt={car.name}
        className="w-full h-40 object-cover rounded-xl"
      />
      <h2 className="text-lg font-semibold mt-2">{car.name}</h2>
      <p className="text-gray-600">{car.type}</p>
      <p className="text-gray-700 font-medium">${car.pricePerDay} / day</p>
      <div className="text-sm text-gray-500 mt-2">
        {car.seats} Seats • {car.transmission} • {car.fuel}
      </div>
      <button className="mt-3 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
        Rent Now
      </button>
    </div>
  );
}
