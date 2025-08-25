import React, { useMemo } from "react";

const PlanetDisplay = ({ planetsVisited }) => {
  // Con useMemo, el cálculo de totalPlanets solo se ejecutará cuando `planetsVisited` cambie.
  // Esto evita que se recalcule en cada render si otras props o estados cambian.
  const totalPlanets = useMemo(() => {
    console.log("Calculando planetas únicos...");
    const uniquePlanets = new Set(planetsVisited);
    return uniquePlanets.size;
  }, [planetsVisited]);

  return (
    <div>
      <h3>Planetas Visitados</h3>
      <p>Total de planetas únicos: {totalPlanets}</p>
      <ul>
        {planetsVisited.map((planet, index) => (
          <li key={index}>{planet}</li>
        ))}
      </ul>
    </div>
  );
};

export default PlanetDisplay;
