
'use server';

import {
  createOffer,
  updateOffer,
  deleteOffer,
  type CreateOfferData,
  type UpdateOfferData,
} from './api';

import {
  createOfferSchema,
  updateOfferSchema,
} from './schemas';

export async function createOfferAction(data: CreateOfferData) {
  const validation = createOfferSchema.safeParse(data);

  if (!validation.success) {
    return {
      ok: false as const,
      status: 400,
      message: validation.error.issues[0]?.message ?? 'Données invalides.',
    };
  }

  return createOffer(validation.data);
}

export async function updateOfferAction(
  id: number,
  data: UpdateOfferData,
) {
  const validation = updateOfferSchema.safeParse(data);

  if (!validation.success) {
    return {
      ok: false as const,
      status: 400,
      message: validation.error.issues[0]?.message ?? 'Données invalides.',
    };
  }

  return updateOffer(id, validation.data);
}

export async function deleteOfferAction(id: number) {
  return deleteOffer(id);
}
