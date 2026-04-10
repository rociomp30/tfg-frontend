import { api } from 'src/boot/axios'

const VARIANT_IMPORTS_ENDPOINT =
  import.meta.env.VITE_VARIANT_IMPORTS_ENDPOINT || '/variant-imports'

export async function getVariantImports(params = {}) {
  const response = await api.get(VARIANT_IMPORTS_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function createVariantImport(payload) {
  const response = await api.post(VARIANT_IMPORTS_ENDPOINT, payload)
  return response.data?.data || response.data
}
