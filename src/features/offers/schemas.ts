
import { z } from 'zod';

export const createOfferSchema = z.object({
  title: z.string().min(1, 'Le titre est obligatoire.'),
  description: z.string().min(1, 'La description est obligatoire.'),
  image: z.string().min(1, "L'image est obligatoire."),
  skills: z.array(z.string()).min(1, 'Ajoutez au moins une compétence.'),
  minBudget: z.number().positive('Le budget minimum doit être positif.'),
  maxBudget: z.number().positive('Le budget maximum doit être positif.'),
  deadline: z.string().min(1, 'La date limite est obligatoire.'),
  availableTasks: z.number().int().min(1, 'Ajoutez au moins une tâche.'),
}).refine((data) => data.maxBudget >= data.minBudget, {
  message: 'Le budget maximum doit être supérieur au budget minimum.',
  path: ['maxBudget'],
});

export const updateOfferSchema = createOfferSchema.partial();

export type CreateOfferFormData = z.infer<typeof createOfferSchema>;
export type UpdateOfferFormData = z.infer<typeof updateOfferSchema>;
