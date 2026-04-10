import { api } from 'src/boot/axios'

const GENETIC_ANALYSIS_ENDPOINT =
  import.meta.env.VITE_GENETIC_ANALYSES_ENDPOINT || '/genetic-analyses'

export async function getAllGeneticAnalyses(params = {}) {
  const response = await api.get(GENETIC_ANALYSIS_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getGeneticAnalysisById(id) {
  const response = await api.get(`${GENETIC_ANALYSIS_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createGeneticAnalysis(geneticAnalysis) {
  const response = await api.post(GENETIC_ANALYSIS_ENDPOINT, geneticAnalysis)
  return response.data?.data || response.data
}

export async function updateGeneticAnalysis(id, geneticAnalysis) {
  const response = await api.put(`${GENETIC_ANALYSIS_ENDPOINT}/${id}`, geneticAnalysis)
  return response.data?.data || response.data
}

export async function deleteGeneticAnalysis(id) {
  const response = await api.delete(`${GENETIC_ANALYSIS_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}
