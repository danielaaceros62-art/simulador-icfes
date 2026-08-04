import React, { useState, useEffect, useRef } from 'react';

const TIEMPO_POR_PREGUNTA = 120;

/**
 * Renderiza una pregunta con sus opciones y un cronómetro regresivo.
 * El componente asume que será remontado (vía prop `key` en el padre)
 * cada vez que cambie la pregunta, para que el temporizador se reinicie
 * de forma limpia en lugar de arrastrar estado de la pregunta anterior.
 *
 * @param {{
 *   data: { id: string, texto: string, opciones: string[] },
 *   onAnswer: (opcionSeleccionada: string | null) => void
 * }} props
 */
const Pregunta = ({ data, onAnswer }) => {
  const [tiempoRestante, setTiempoRestante] = useState(TIEMPO_POR_PREGUNTA);
  const yaRespondida = useRef(false);

  useEffect(() => {
    yaRespondida.current = false;
    setTiempoRestante(TIEMPO_POR_PREGUNTA);

    const intervalo = setInterval(() => {
      setTiempoRestante((prev) => {
        if (prev <= 1) {
          clearInterval(intervalo);

          if (!yaRespondida.current) {
            yaRespondida.current = true;
            onAnswer(null);
          }

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.id]);

  const manejarRespuesta = (opcion) => {
    if (yaRespondida.current) return;
    yaRespondida.current = true;
    onAnswer(opcion);
  };

  return (
    <div style={estilos.tarjeta}>
      <h3 style={estilos.textoPregunta}>{data.texto}</h3>

      <div style={estilos.opciones}>
        {data.opciones.map((opcion, indice) => (
          <button
            key={`${data.id}-${indice}`}
            type="button"
            onClick={() => manejarRespuesta(opcion)}
            style={estilos.botonOpcion}
          >
            {opcion}
          </button>
        ))}
      </div>

      <p style={tiempoRestante <= 10 ? estilos.tiempoUrgente : estilos.tiempo}>
        ⏱ Tiempo restante: {tiempoRestante}s
      </p>
    </div>
  );
};

const estilos = {
  tarjeta: {
    padding: '1.25rem',
    borderRadius: '0.75rem',
    border: '1px solid #e5e7eb',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  textoPregunta: {
    fontSize: '1.05rem',
    marginBottom: '1rem',
    color: '#111827',
  },
  opciones: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  botonOpcion: {
    padding: '0.6rem 0.9rem',
    borderRadius: '0.5rem',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    textAlign: 'left',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  tiempo: {
    marginTop: '1rem',
    fontSize: '0.85rem',
    color: '#6b7280',
  },
  tiempoUrgente: {
    marginTop: '1rem',
    fontSize: '0.85rem',
    color: '#b91c1c',
    fontWeight: 700,
  },
};

export default Pregunta;
