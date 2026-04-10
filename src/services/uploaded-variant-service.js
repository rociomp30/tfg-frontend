import { api } from 'src/boot/axios'

const UPLOADED_VARIANTS_ENDPOINT =
  import.meta.env.VITE_UPLOADED_VARIANTS_ENDPOINT || '/uploaded-variants'

export async function getUploadedVariants(params = {}) {
  const response = await api.get(UPLOADED_VARIANTS_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function createUploadedVariant(payload) {
  const response = await api.post(UPLOADED_VARIANTS_ENDPOINT, payload)
  return response.data?.data || response.data
}
