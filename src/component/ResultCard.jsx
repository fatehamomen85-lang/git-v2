import "./ResultCard.css";

function ResultCard({ car }) {
  return (
    <div className="car-card">
      <img
        src={car.image}
        alt={`${car.make} ${car.model}`}
        className="car-image"
      />

      <div className="car-details">
        <h2>
          {car.make} {car.model}
        </h2>

        <p>Year: {car.year}</p>
        <p>Location: {car.location}</p>
        <p>Price: ${car.price}</p>
      </div>
    </div>
  );
}

export default ResultCard;
