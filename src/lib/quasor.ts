// Quasor, el personaje oficial de la marca: el cerebrito ámbar con ojos, guantes y
// zapatillas. Las poses son los recortes originales, sin el borde blanco de los
// stickers, a 2x y en WebP en public/quasor/.
// w y h: tamaño real, para reservar el lugar. fx: dónde están los pies (0 a 1 del ancho),
// para la sombra en el piso y para que se incline desde ahí. fw: qué tan abiertos.
export const POSES = {
  saludando: { w: 340, h: 336, fx: 0.575, fw: 0.376 },
  celular: { w: 293, h: 340, fx: 0.483, fw: 0.423 },
  mate: { w: 273, h: 340, fx: 0.545, fw: 0.487 },
  pulgar: { w: 270, h: 340, fx: 0.52, fw: 0.485 },
  lupa: { w: 321, h: 340, fx: 0.493, fw: 0.424 },
  megafono: { w: 340, h: 278, fx: 0.391, fw: 0.321 },
  trofeo: { w: 323, h: 340, fx: 0.634, fw: 0.347 },
  auriculares: { w: 340, h: 336, fx: 0.423, fw: 0.368 },
  reloj: { w: 296, h: 340, fx: 0.474, fw: 0.449 },
  corriendo: { w: 340, h: 324, fx: 0.641, fw: 0.124 },
  festejando: { w: 340, h: 309, fx: 0.498, fw: 0.335 },
  sentado: { w: 318, h: 340, fx: 0.595, fw: 0.387 },
  senalando: { w: 340, h: 310, fx: 0.384, fw: 0.353 },
  guino: { w: 340, h: 314, fx: 0.45, fw: 0.774 },
  sorpresa: { w: 340, h: 320, fx: 0.492, fw: 0.638 },
  risa: { w: 340, h: 321, fx: 0.495, fw: 0.641 },
} as const;
export type Pose = keyof typeof POSES;
