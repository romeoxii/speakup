import { request } from './api'

export const authApi = {
  login: (email, password) =>
    request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () => request('/logout', { method: 'POST' }),

  getCurrentUser: () => request('/user'),
}
