
import { apiClient } from 'lib/api-client';
import type { LoginInput, RegisterInput } from './schemas';

type AuthResponse = {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
};

type RegisterResponse = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'delegator' | 'collaborator';
  createdAt: string;
};

export const loginRequest = (data: LoginInput) =>
  apiClient<AuthResponse>('/sessions', {
    method: 'POST',
    body: JSON.stringify({
      email: data.identifier,
      password: data.password,
    }),
  });

export const registerRequest = (data: RegisterInput) =>
  apiClient<RegisterResponse>('/users', {
    method: 'POST',
    body: JSON.stringify({
      lastName: data.nom,
      firstName: data.prenoms,
      phone: data.telephone,
      email: data.email,
      password: data.password,
      role: data.role,
    }),
  });
