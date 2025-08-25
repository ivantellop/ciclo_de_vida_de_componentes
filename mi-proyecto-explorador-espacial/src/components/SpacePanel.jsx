import React, { useState, useEffect } from "react";
import PlanetDisplay from "./PlanetDisplay";
import FuelGauge from "./FuelGauge";

const SpacePanel = () => {
  // 1. Estado (useState)
  const [distance, setDistance] = useState(0);
  const [fuel, setFuel] = useState(100);
  const [status, setStatus] = useState("Despegando...");
  const [planets, setPlanets] = useState(["Tierra"]);

  // 2. Efecto para el Montaje (Mounting)
  // El efecto se ejecuta una única vez cuando el componente se monta.
  // Es ideal para inicializar la misión y establecer el estado inicial de la nave.
  useEffect(() => {
    console.log("🚀 El panel de control se ha montado. ¡Iniciando misión!");
    setStatus("Navegando hacia el espacio exterior.");

    // Simular un viaje cada segundo
    const interval = setInterval(() => {
      setDistance((prevDistance) => prevDistance + 1000);
      setFuel((prevFuel) => prevFuel - 1);
    }, 1000);

    // 3. Función de Limpieza para el Desmontaje (Unmounting)
    // Se ejecuta cuando el componente se va a destruir o antes de cada re-ejecución del efecto.
    // Esto es crucial para evitar fugas de memoria, por ejemplo, al limpiar el intervalo.
    return () => {
      console.log(
        "🛑 El panel de control se va a desmontar. ¡Apagando sistemas!"
      );
      clearInterval(interval);
    };
  }, []); // El array de dependencias vacío [] asegura que este efecto solo se ejecute en el montaje.

  // 4. Efecto para la Actualización (Updating)
  // El efecto se ejecuta cada vez que el `fuel` o el `distance` cambian.
  // Nos permite reaccionar a los cambios de estado.
  useEffect(() => {
    // Si el combustible es bajo, mostramos una alerta
    if (fuel <= 20 && fuel > 0) {
      setStatus("¡Advertencia! Bajo nivel de combustible.");
    } else if (fuel <= 0) {
      setStatus("¡Combustible agotado! Buscando planeta de emergencia...");
      // En un escenario real, aquí detendríamos el viaje
    }

    // Si la distancia es un múltiplo de 10000, "visitamos" un nuevo planeta
    if (distance > 0 && distance % 10000 === 0) {
      const newPlanet = `Planeta ${Math.floor(distance / 10000)}`;
      setPlanets((prevPlanets) => [...prevPlanets, newPlanet]);
      setStatus(`¡Hemos llegado al ${newPlanet}!`);
    }

    console.log(
      `Estado actualizado: Distancia: ${distance} km, Combustible: ${fuel}%`
    );
  }, [distance, fuel]); // El efecto se vuelve a ejecutar si `distance` o `fuel` cambian.

  return (
    <div>
      <h2>Panel de Control del Explorador Espacial</h2>
      <p>
        Estado de la Misión: <strong>{status}</strong>
      </p>
      <p>Distancia Recorrida: {distance} km</p>
      <FuelGauge fuelLevel={fuel} />
      <PlanetDisplay planetsVisited={planets} />
    </div>
  );
};

export default SpacePanel;
