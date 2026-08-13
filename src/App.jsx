import { useState } from "react";
import "./App.css";

import Header from "./component/Header";
import UploadForm from "./component/UploadForm";
import ResultCard from "./component/ResultCard";
import Footer from "./component/Footer";

function App() {
  const [cars, setCars] = useState([]);

  const findCars = async () => {
    try {
      const response = await fetch("http://localhost:7071/api/insuranceApi");

      if (!response.ok) {
        throw new Error("Failed to fetch cars");
      }

      const data = await response.json();

      setCars(data);
    } catch (error) {
      console.error("Error fetching cars:", error);
    }
  };

  return (
    <>
      <Header />

      <UploadForm onFindCars={findCars} />

      {cars.map((car) => (
        <ResultCard key={car.id} car={car} />
      ))}

      <Footer />
    </>
  );
}

export default App;
