import { api } from 'src/boot/axios'

const ANALYSIS_REPORT_ITEMS_ENDPOINT =
  import.meta.env.VITE_ANALYSIS_REPORT_ITEMS_ENDPOINT || '/analysis-report-items'

export async function getAnalysisReportItems(params = {}) {
  const response = await api.get(ANALYSIS_REPORT_ITEMS_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function createAnalysisReportItem(payload) {
  const response = await api.post(ANALYSIS_REPORT_ITEMS_ENDPOINT, payload)
  return response.data?.data || response.data
}
