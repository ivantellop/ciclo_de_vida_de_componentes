import React from "react";

const FuelGauge = ({ fuelLevel }) => {
  return (
    <div>
      <h3>Indicador de Combustible</h3>
      <p>Nivel actual: {fuelLevel}%</p>
    </div>
  );
};

export default FuelGauge;
