import { api } from 'src/boot/axios'

const DISEASE_ENDPOINT = import.meta.env.VITE_DISEASES_ENDPOINT || '/diseases'

export async function getAllDiseases(params = {}) {
  const response = await api.get(DISEASE_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getDiseaseById(id) {
  const response = await api.get(`${DISEASE_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createDisease(disease) {
  const response = await api.post(DISEASE_ENDPOINT, disease)
  return response.data?.data || response.data
}

export async function updateDisease(id, disease) {
  const response = await api.put(`${DISEASE_ENDPOINT}/${id}`, disease)
  return response.data?.data || response.data
}

export async function deleteDisease(id) {
  const response = await api.delete(`${DISEASE_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}
