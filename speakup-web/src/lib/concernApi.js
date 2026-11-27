import { request } from './api'

export const concernApi = {
  getConcerns: (page = 1) => request(`/concerns?page=${page}`),

  getConcern: (id) => request(`/concerns/${id}`),

  createConcern: (title, body) =>
    request('/concerns', {
      method: 'POST',
      body: JSON.stringify({ title, body }),
    }),

  getHrConcerns: (status = '', page = 1) => {
    const params = new URLSearchParams({ page })
    if (status) params.set('status', status)
    return request(`/hr/concerns?${params}`)
  },

  getHrStats: () => request('/hr/stats'),

  updateStatus: (id, status) =>
    request(`/hr/concerns/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
}
