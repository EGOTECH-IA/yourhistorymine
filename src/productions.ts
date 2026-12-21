import type { Production } from './catalog'
const img = (name: string) => import.meta.env.BASE_URL + 'images/' + name
export const productions: Production[] = [
  { id: 'dar-sin-esperar', title: 'Dar, sin esperar', format: 'Cortometraje', genre: 'Drama',
    origin: 'Inspirado en hechos reales', description: 'Un veterinario encuentra, en las historias de sus pacientes, recuerdos de quienes le enseñaron a comprender la vida.',
    image: img('dar-sin-esperar.jpg'), imageCredit: 'Markus Laanisto / Unsplash', author: 'Franco Esquisino', creatorId: 'franco', status: 'En desarrollo' },
  { id: 'relacion', title: 'La relación más tóxica de mi vida', format: 'Cortometraje', genre: 'Drama',
    origin: 'Ficción', description: 'Una historia sobre el amor y las contradicciones que pueden esconderse en nuestras formas de querer.',
    image: img('relacion.jpg'), imageCredit: 'Dima Pechurin / Unsplash', author: 'Franco Esquisino', creatorId: 'franco', status: 'En desarrollo' },
]
