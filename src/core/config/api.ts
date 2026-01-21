import AuthLocalService from '@/features/auth/data/datasources/auth.local';
import { ApiError } from '../errors/api.error';
import type { QueryParam } from '../types/queryParam.type';

interface Config {
  url: string;
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  headers?: HeadersInit;
  data?: unknown;
  requireToken?: boolean;
  query?: QueryParam;
  isPokemonApi?: boolean;
}

export const request = async <T = unknown>(config: Config): Promise<T> => {
  const init: RequestInit = {
    method: config.method,
    headers: {
      'Content-Type': 'application/json',
      ...config.headers,
    },
    body: JSON.stringify(config.data),
  };

  if (config.query) {
    const queryString = new URLSearchParams(
      Object.entries(config.query).map(([key, value]) => [key, String(value)]),
    ).toString();
    config.url += `?${queryString}`;
  }

  if (config.requireToken) {
    const authLocal = new AuthLocalService();
    init.headers = {
      ...init.headers,
      Authorization: `Bearer ${authLocal.getAccessToken() || ''}`,
    };
  }

  const apiUrl = config.isPokemonApi
    ? 'https://pokeapi.co/api/v2/'
    : import.meta.env.VITE_API_URL;

  const response: Response = await fetch(`${apiUrl}${config.url}`, init);

  if (!response.ok) throw new ApiError(response.statusText, response.status);

  return await response.json();
};

export const methods = {
  POST: 'POST',
  GET: 'GET',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
} as const;

export const endpoints = {
  pokemon: 'pokemon',
  auth: 'login',
  user: 'profile',
};
