import { api } from 'src/boot/axios'

const PATIENTS_ENDPOINT = import.meta.env.VITE_PATIENTS_ENDPOINT || '/patients'

export async function getPatients(params = {}) {
  const response = await api.get(PATIENTS_ENDPOINT, { params })
  return response.data?.data || response.data
}
