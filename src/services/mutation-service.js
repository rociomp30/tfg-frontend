import { api } from 'src/boot/axios'

const MUTATION_ENDPOINT = import.meta.env.VITE_MUTATIONS_ENDPOINT || '/mutations'

export async function getAllMutations(params = {}) {
  const response = await api.get(MUTATION_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getMutationById(id) {
  const response = await api.get(`${MUTATION_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createMutation(mutation) {
  const response = await api.post(MUTATION_ENDPOINT, mutation)
  return response.data?.data || response.data
}

export async function updateMutation(id, mutation) {
  const response = await api.put(`${MUTATION_ENDPOINT}/${id}`, mutation)
  return response.data?.data || response.data
}

export async function deleteMutation(id) {
  const response = await api.delete(`${MUTATION_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}
