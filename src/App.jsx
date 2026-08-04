import React, { useState } from 'react';
import SelectorSimulacro from './components/SelectorSimulacro';
import SimuladorICFES from './components/SimuladorICFES';

/**
 * Componente raíz de la aplicación. Controla la transición entre la
 * pantalla de selección (área + modo) y el simulacro en curso.
 */
const App = () => {
  const [simulacroActivo, setSimulacroActivo] = useState(null);

  const iniciarSimulacro = ({ area, modo }) => {
    setSimulacroActivo({ area, modo });
  };

  const volverAlSelector = () => {
    setSimulacroActivo(null);
  };

  return (
    <div style={estilos.pagina}>
      {simulacroActivo ? (
        <>
          <button type="button" onClick={volverAlSelector} style={estilos.botonVolver}>
            ← Cambiar área o modo
          </button>
          <SimuladorICFES area={simulacroActivo.area} modo={simulacroActivo.modo} />
        </>
      ) : (
        <SelectorSimulacro onIniciar={iniciarSimulacro} />
      )}
    </div>
  );
};

const estilos = {
  pagina: {
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
    padding: '1.5rem',
  },
  botonVolver: {
    display: 'block',
    margin: '0 auto 1rem',
    maxWidth: '600px',
    padding: '0.4rem 0.8rem',
    borderRadius: '0.5rem',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    fontSize: '0.85rem',
    cursor: 'pointer',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
};

export default App;
