
import { cookies } from 'next/headers';
import type { Offer } from './types';

const BASE_URL = `${process.env.API_URL}/api/v1`;

export type OffersApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message?: string };

export type CreateOfferData = {
  title: string;
  description: string;
  image: string;
  skills: string[];
  minBudget: number;
  maxBudget: number;
  deadline: string;
  availableTasks: number;
};

export type UpdateOfferData = Partial<CreateOfferData>;

async function authenticatedRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<OffersApiResult<T>> {
  try {
    const token = (await cookies()).get('token')?.value;

    if (!token) {
      return {
        ok: false,
        status: 401,
        message: 'Vous devez être connecté.',
      };
    }

    const response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
      cache: 'no-store',
    });

    const body = await response.json().catch(() => ({}));

    if (!response.ok) {
      const message = Array.isArray(body.message)
        ? body.message[0]
        : body.message;

      return {
        ok: false,
        status: response.status,
        message,
      };
    }

    return {
      ok: true,
      data: body as T,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      message: 'Erreur de connexion au serveur.',
    };
  }
}

export async function getOffers(): Promise<OffersApiResult<Offer[]>> {
  return authenticatedRequest<Offer[]>('/offers');
}

export async function createOffer(
  data: CreateOfferData,
): Promise<OffersApiResult<Offer>> {
  return authenticatedRequest<Offer>('/offers', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateOffer(
  id: number,
  data: UpdateOfferData,
): Promise<OffersApiResult<Offer>> {
  return authenticatedRequest<Offer>(`/offers/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteOffer(
  id: number,
): Promise<OffersApiResult<void>> {
  return authenticatedRequest<void>(`/offers/${id}`, {
    method: 'DELETE',
  });
}
