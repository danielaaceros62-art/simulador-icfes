import React, { useState } from 'react';

const AREAS_DISPONIBLES = [
  { id: 'matematicas', etiqueta: 'Matemáticas' },
  { id: 'lectura-critica', etiqueta: 'Lectura Crítica' },
  { id: 'ciencias-naturales', etiqueta: 'Ciencias Naturales' },
  { id: 'sociales-ciudadanas', etiqueta: 'Sociales y Ciudadanas' },
  { id: 'ingles', etiqueta: 'Inglés' },
];

const MODOS_DISPONIBLES = [
  { id: 'practica', etiqueta: 'Práctica libre' },
  { id: 'cronometrado', etiqueta: 'Simulacro cronometrado' },
];

/**
 * Pantalla previa al simulacro: permite elegir el área a evaluar y el modo.
 * Es un componente controlado que delega la decisión final al padre
 * mediante la prop `onIniciar`.
 *
 * @param {{ onIniciar: (seleccion: { area: string, modo: string }) => void }} props
 */
const SelectorSimulacro = ({ onIniciar }) => {
  const [areaSeleccionada, setAreaSeleccionada] = useState(AREAS_DISPONIBLES[0].id);
  const [modoSeleccionado, setModoSeleccionado] = useState(MODOS_DISPONIBLES[0].id);

  const manejarInicio = (evento) => {
    evento.preventDefault();
    onIniciar({ area: areaSeleccionada, modo: modoSeleccionado });
  };

  return (
    <form onSubmit={manejarInicio} style={estilos.contenedor}>
      <h1 style={estilos.titulo}>🎯 Simulador ICFES</h1>
      <p style={estilos.subtitulo}>Elige el área y el modo para comenzar tu simulacro.</p>

      <div style={estilos.campo}>
        <label htmlFor="area" style={estilos.etiqueta}>
          Área
        </label>
        <select
          id="area"
          value={areaSeleccionada}
          onChange={(evento) => setAreaSeleccionada(evento.target.value)}
          style={estilos.select}
        >
          {AREAS_DISPONIBLES.map((area) => (
            <option key={area.id} value={area.id}>
              {area.etiqueta}
            </option>
          ))}
        </select>
      </div>

      <div style={estilos.campo}>
        <label htmlFor="modo" style={estilos.etiqueta}>
          Modo
        </label>
        <select
          id="modo"
          value={modoSeleccionado}
          onChange={(evento) => setModoSeleccionado(evento.target.value)}
          style={estilos.select}
        >
          {MODOS_DISPONIBLES.map((modo) => (
            <option key={modo.id} value={modo.id}>
              {modo.etiqueta}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" style={estilos.boton}>
        Iniciar simulacro
      </button>
    </form>
  );
};

const estilos = {
  contenedor: {
    maxWidth: '420px',
    margin: '4rem auto 0',
    padding: '1.75rem',
    borderRadius: '0.75rem',
    border: '1px solid #e5e7eb',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  titulo: {
    fontSize: '1.4rem',
    fontWeight: 700,
    margin: 0,
    color: '#111827',
  },
  subtitulo: {
    fontSize: '0.9rem',
    color: '#6b7280',
    margin: 0,
  },
  campo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
  },
  etiqueta: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#374151',
  },
  select: {
    padding: '0.55rem 0.7rem',
    borderRadius: '0.5rem',
    border: '1px solid #d1d5db',
    fontSize: '0.95rem',
  },
  boton: {
    marginTop: '0.5rem',
    padding: '0.65rem',
    borderRadius: '0.5rem',
    border: 'none',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontWeight: 600,
    fontSize: '0.95rem',
    cursor: 'pointer',
  },
};

export default SelectorSimulacro;
