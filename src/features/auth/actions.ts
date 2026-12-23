
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { loginSchema, registerSchema } from './schemas';
import { loginRequest, registerRequest } from './api';

export type AuthState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

async function saveToken(token: string) {
  (await cookies()).set('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function loginAction(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const result = await loginRequest(parsed.data);

  if (!result.ok) {
    return {
      ok: false,
      message:
        result.status === 0
          ? result.message
          : result.message || 'Identifiants incorrects',
    };
  }

  await saveToken(result.data.accessToken);
  redirect('/offers');
}

export async function registerAction(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const result = await registerRequest(parsed.data);

  if (!result.ok) {
    return {
      ok: false,
      message:
        result.status === 409
          ? 'Cet email est déjà associé à un compte'
          : result.message || 'Erreur lors de l’inscription',
    };
  }

  redirect('/login?registered=true');
}
