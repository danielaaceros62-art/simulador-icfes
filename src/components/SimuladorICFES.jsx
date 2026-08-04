import React, { useState, useEffect } from 'react';
import Pregunta from './Pregunta';
import { obtenerPreguntasPorArea } from '../services/icfesService';

/**
 * Orquesta el flujo completo de un simulacro ICFES: carga las preguntas
 * del área seleccionada, controla el índice de la pregunta actual y
 * acumula el puntaje. Toda la lógica de acceso a datos vive en
 * icfesService.js; este componente solo gestiona el flujo de la UI.
 *
 * @param {{ area: string, modo: string }} props
 */
const SimuladorICFES = ({ area, modo }) => {
  const [preguntas, setPreguntas] = useState([]);
  const [indice, setIndice] = useState(0);
  const [puntaje, setPuntaje] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelado = false;

    const cargarPreguntas = async () => {
      setCargando(true);
      setError(null);
      setIndice(0);
      setPuntaje(0);

      try {
        const lista = await obtenerPreguntasPorArea(area);

        if (!cancelado) {
          setPreguntas(lista);
        }
      } catch (errorCarga) {
        if (!cancelado) {
          setError(errorCarga.message);
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    };

    cargarPreguntas();

    return () => {
      cancelado = true;
    };
  }, [area]);

  const responder = (opcionSeleccionada) => {
    const preguntaActual = preguntas[indice];

    if (opcionSeleccionada === preguntaActual.respuestaCorrecta) {
      setPuntaje((prev) => prev + 1);
    }

    setIndice((prev) => prev + 1);
  };

  if (cargando) {
    return (
      <div style={estilos.contenedor}>
        <p>Cargando preguntas de {area}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={estilos.contenedor}>
        <p style={estilos.mensajeError} role="alert">
          ⚠ {error}
        </p>
      </div>
    );
  }

  if (preguntas.length === 0) {
    return (
      <div style={estilos.contenedor}>
        <p>No hay preguntas disponibles para el área "{area}".</p>
      </div>
    );
  }

  return (
    <div style={estilos.contenedor}>
      <h2 style={estilos.titulo}>
        {modo} - {area}
      </h2>

      {indice < preguntas.length ? (
        <Pregunta key={preguntas[indice].id} data={preguntas[indice]} onAnswer={responder} />
      ) : (
        <p style={estilos.resultado}>
          ✅ Simulacro terminado. Puntaje: {puntaje}/{preguntas.length}
        </p>
      )}
    </div>
  );
};

const estilos = {
  contenedor: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '1.5rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  titulo: {
    fontSize: '1.25rem',
    fontWeight: 700,
    marginBottom: '1rem',
    color: '#111827',
  },
  mensajeError: {
    color: '#b91c1c',
    fontWeight: 600,
  },
  resultado: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#15803d',
  },
};

export default SimuladorICFES;
