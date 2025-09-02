import CarCard from "./CarCard";
import { cars } from "./cars";

export default function CarList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
