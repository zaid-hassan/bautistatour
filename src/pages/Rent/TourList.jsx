import TourCard from "./TourCard";
// We no longer need to import `tours` here, as it's passed down as a prop.

export default function TourList({ tours, onTourClick }) {
  return (
    <div className="mt-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tours.map((tour) => (
          <TourCard 
            key={tour.id} 
            tour={tour} 
            onTourClick={onTourClick} // Pass the handler to each card
          />
        ))}
      </div>
    </div>
  );
}