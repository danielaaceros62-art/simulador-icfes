import { collection, getDocs, query, limit as limitQuery } from 'firebase/firestore';
import { db } from '../firebase/config';

/**
 * Obtiene las preguntas de un área específica del ICFES desde Firestore.
 * Cada área corresponde a una colección independiente (ej: "matematicas", "lectura-critica").
 *
 * @param {string} area - Nombre de la colección/área a consultar.
 * @param {number} [cantidad] - Límite opcional de preguntas a traer.
 * @returns {Promise<Array<{id: string, texto: string, opciones: string[], respuestaCorrecta: string}>>}
 */
export const obtenerPreguntasPorArea = async (area, cantidad) => {
  if (!area || typeof area !== 'string') {
    throw new Error('Debes especificar un área válida para cargar las preguntas.');
  }

  try {
    const preguntasRef = collection(db, area);
    const consulta = cantidad ? query(preguntasRef, limitQuery(cantidad)) : preguntasRef;

    const querySnapshot = await getDocs(consulta);

    if (querySnapshot.empty) {
      return [];
    }

    return querySnapshot.docs.map((documento) => ({
      id: documento.id,
      ...documento.data(),
    }));
  } catch (error) {
    throw traducirErrorFirestore(error);
  }
};

/**
 * Traduce errores comunes de Firestore a mensajes legibles en español.
 * @param {{ code?: string, message: string }} error
 * @returns {Error}
 */
const traducirErrorFirestore = (error) => {
  const mapaErrores = {
    'permission-denied': 'No tienes permisos para acceder a estas preguntas.',
    unavailable: 'El servicio no está disponible en este momento. Intenta más tarde.',
    'not-found': 'No se encontró la colección de preguntas solicitada.',
  };

  const mensaje = mapaErrores[error.code] ?? error.message ?? 'Error al cargar las preguntas.';
  return new Error(mensaje);
};
