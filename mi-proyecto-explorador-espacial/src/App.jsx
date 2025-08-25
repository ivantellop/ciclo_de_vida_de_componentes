import React, { useState } from 'react';
import SpacePanel from './components/SpacePanel';
import './App.css'; 

function App() {
  const [showPanel, setShowPanel] = useState(true);

  return (
    <div className="App">
      <h1>Mi Nave Espacial</h1>
      <button onClick={() => setShowPanel(!showPanel)}>
        {showPanel ? 'Ocultar Panel' : 'Mostrar Panel'}
      </button>
      {showPanel && <SpacePanel />}
    </div>
  );
}

export default App;