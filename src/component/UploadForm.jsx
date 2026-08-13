import { useState } from "react";
import "./UploadForm.css";

function UploadForm({ onFindCars }) {
  const [location, setLocation] = useState("");
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");

  const handleFindCar = (event) => {
    event.preventDefault();

    onFindCars();
  };

  return (
    <section className="upload-section">
      <h2>Find cars for sale</h2>
      <p>Search our cars and find your perfect car</p>

      <form className="upload-form" onSubmit={handleFindCar}>
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <select
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            <option value="auckland">Auckland</option>
            <option value="wellington">Wellington</option>
            <option value="christchurch">Christchurch</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="year">Vehicle Year</label>
          <select
            id="year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="">Any Year</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="make">Vehicle Make</label>
          <select
            id="make"
            value={make}
            onChange={(e) => setMake(e.target.value)}
          >
            <option value="">All Makes</option>
            <option value="toyota">Toyota</option>
            <option value="ford">Ford</option>
            <option value="mazda">Mazda</option>
            <option value="nissan">Nissan</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="model">Vehicle Model</label>
          <select
            id="model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          >
            <option value="">All Models</option>
            <option value="corolla">Corolla</option>
            <option value="rav4">RAV4</option>
            <option value="hilux">Hilux</option>
            <option value="cx5">CX-5</option>
          </select>
        </div>

        <button type="submit" className="find-car-button">
          Find a Car
        </button>
      </form>
    </section>
  );
}

export default UploadForm;
