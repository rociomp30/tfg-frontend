import { api } from 'src/boot/axios'

const ANALYSIS_DETECTED_MUTATION_ENDPOINT =
  import.meta.env.VITE_ANALYSIS_DETECTED_MUTATIONS_ENDPOINT || '/analysis-detected-mutations'

export async function getAllAnalysisDetectedMutations(params = {}) {
  const response = await api.get(ANALYSIS_DETECTED_MUTATION_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getAnalysisDetectedMutationById(id) {
  const response = await api.get(`${ANALYSIS_DETECTED_MUTATION_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createAnalysisDetectedMutation(analysisDetectedMutation) {
  const response = await api.post(
    ANALYSIS_DETECTED_MUTATION_ENDPOINT,
    analysisDetectedMutation,
  )
  return response.data?.data || response.data
}

export async function updateAnalysisDetectedMutation(id, analysisDetectedMutation) {
  const response = await api.put(
    `${ANALYSIS_DETECTED_MUTATION_ENDPOINT}/${id}`,
    analysisDetectedMutation,
  )
  return response.data?.data || response.data
}

export async function deleteAnalysisDetectedMutation(id) {
  const response = await api.delete(`${ANALYSIS_DETECTED_MUTATION_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}
