// Colecciones de contenido. Por ahora una: las guías (src/guias/*.md), que se publican en
// /guias/<archivo>. Cada guía apunta a una búsqueda real (ver docs/guias.md).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guias = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/guias' }),
  schema: z.object({
    /** El H1. */
    titulo: z.string(),
    /** El <title> sin la marca (se le suma « · Quasor»): hasta 52 caracteres. */
    seo: z.string().max(52),
    /** Meta description: 135 a 160 caracteres. */
    descripcion: z.string().min(110).max(165),
    rubro: z.enum(['inmobiliaria', 'concesionaria', 'ambos']),
    publicado: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    /** Una o dos frases debajo del H1 y en la lista de guías. */
    bajada: z.string(),
    relacionadas: z.array(z.string()).default([]),
    preguntas: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { guias };
