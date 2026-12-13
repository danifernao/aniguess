// IDs de personajes cuya imagen evade la validación.
// Normalmente los personajes sin imagen usan "default.jpg",
// pero algunos registros utilizan placeholders con nombres distintos.
export const characterIdsWithInvalidImages = new Set<number>([
  161078, 161081, 188194, 299305, 306364, 344021,
]);
