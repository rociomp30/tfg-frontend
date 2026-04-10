import { api } from 'src/boot/axios'

const PATIENTS_ENDPOINT = import.meta.env.VITE_PATIENTS_ENDPOINT || '/patients'

export async function getPatients(params = {}) {
  const response = await api.get(PATIENTS_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getPatientById(id) {
  const response = await api.get(`${PATIENTS_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createPatient(payload) {
  const response = await api.post(PATIENTS_ENDPOINT, payload)
  return response.data?.data || response.data
}
