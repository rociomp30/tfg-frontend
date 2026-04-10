import { api } from 'src/boot/axios'

const MUTATION_DISEASE_ENDPOINT =
  import.meta.env.VITE_MUTATION_DISEASES_ENDPOINT || '/mutation-diseases'

export async function getAllMutationDiseases(params = {}) {
  const response = await api.get(MUTATION_DISEASE_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getMutationDiseaseById(id) {
  const response = await api.get(`${MUTATION_DISEASE_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createMutationDisease(mutationDisease) {
  const response = await api.post(MUTATION_DISEASE_ENDPOINT, mutationDisease)
  return response.data?.data || response.data
}

export async function updateMutationDisease(id, mutationDisease) {
  const response = await api.put(`${MUTATION_DISEASE_ENDPOINT}/${id}`, mutationDisease)
  return response.data?.data || response.data
}

export async function deleteMutationDisease(id) {
  const response = await api.delete(`${MUTATION_DISEASE_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}
