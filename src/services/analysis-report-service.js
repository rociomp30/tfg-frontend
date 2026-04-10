import { api } from 'src/boot/axios'

const ANALYSIS_REPORTS_ENDPOINT =
  import.meta.env.VITE_ANALYSIS_REPORTS_ENDPOINT || '/analysis-reports'

export async function getAnalysisReports(params = {}) {
  const response = await api.get(ANALYSIS_REPORTS_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getAnalysisReportById(id) {
  const response = await api.get(`${ANALYSIS_REPORTS_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createAnalysisReport(payload) {
  const response = await api.post(ANALYSIS_REPORTS_ENDPOINT, payload)
  return response.data?.data || response.data
}
