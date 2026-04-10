import { api } from 'src/boot/axios'

const GENETIC_SEQUENCE_ENDPOINT =
  import.meta.env.VITE_GENETIC_SEQUENCES_ENDPOINT || '/genetic-sequences'

export async function getAllGeneticSequences(params = {}) {
  const response = await api.get(GENETIC_SEQUENCE_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getGeneticSequenceById(id) {
  const response = await api.get(`${GENETIC_SEQUENCE_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createGeneticSequence(geneticSequence) {
  const response = await api.post(GENETIC_SEQUENCE_ENDPOINT, geneticSequence)
  return response.data?.data || response.data
}

export async function updateGeneticSequence(id, geneticSequence) {
  const response = await api.put(`${GENETIC_SEQUENCE_ENDPOINT}/${id}`, geneticSequence)
  return response.data?.data || response.data
}

export async function deleteGeneticSequence(id) {
  const response = await api.delete(`${GENETIC_SEQUENCE_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}
